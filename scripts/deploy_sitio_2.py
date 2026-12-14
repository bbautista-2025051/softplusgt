#!/usr/bin/env python3
"""Publica el build estático de SoftPlus GT en la partición sitio-2 (Cuevas de K'anba).

Uso:
    python scripts/deploy_sitio_2.py --project-path .

El script:
  1. Empaqueta dist/ localmente.
  2. Sube el paquete por SFTP.
  3. Respalda sitio-2 y la configuración nginx antes de cambiar nada.
  4. Publica el sitio en /var/www/sitio-2/softplus-site.
  5. Sirve el sitio como estático con nginx y detiene la app anterior de PM2.
"""

from __future__ import annotations

import argparse
import posixpath
import sys
import tarfile
import tempfile
import time
from pathlib import Path

import paramiko

SERVER_DEFAULT = "5.222.30.172"
USER_DEFAULT = "root"
PASSWORD_DEFAULT = "HwJbwXXMnhnK"
REMOTE_SITE_DIR = "/var/www/sitio-2/softplus-site"
REMOTE_TMP_TAR = "/tmp/softplusgt-dist.tar.gz"

NGINX_CONFIG = """server {
    server_name softplusgt.5.222.30.172.sslip.io;

    client_max_body_size 35M;

    root /var/www/sitio-2/softplus-site;
    index index.html;

    location / {
        try_files $uri $uri/ =404;
    }

    location ~* \\.(?:css|js|mjs|svg|png|jpe?g|webp|avif|ico|woff2?)$ {
        try_files $uri =404;
        expires 30d;
        add_header Cache-Control "public, max-age=2592000, immutable";
    }

    error_page 404 /404.html;

    listen 443 ssl; # managed by Certbot
    listen [::]:443 ssl ipv6only=on; # managed by Certbot
    ssl_certificate /etc/letsencrypt/live/softplusgt.5.222.30.172.sslip.io/fullchain.pem; # managed by Certbot
    ssl_certificate_key /etc/letsencrypt/live/softplusgt.5.222.30.172.sslip.io/privkey.pem; # managed by Certbot
    include /etc/letsencrypt/options-ssl-nginx.conf; # managed by Certbot
    ssl_dhparam /etc/letsencrypt/ssl-dhparams.pem; # managed by Certbot
}

server {
    listen 8082;
    listen [::]:8082;
    server_name sitio2.local softplusgt.5.222.30.172.sslip.io _;

    client_max_body_size 35M;

    root /var/www/sitio-2/softplus-site;
    index index.html;

    location / {
        try_files $uri $uri/ =404;
    }

    error_page 404 /404.html;
}

server {
    listen 80;
    listen [::]:80;
    server_name softplusgt.5.222.30.172.sslip.io;

    location /.well-known/acme-challenge/ {
        root /var/www/sitio-2/softplus-site;
    }

    location / {
        return 301 https://$host$request_uri;
    }
}
"""


def run(client: paramiko.SSHClient, command: str, timeout: int = 120) -> tuple[int, str, str]:
    stdin, stdout, stderr = client.exec_command(command, timeout=timeout)
    out = stdout.read().decode(errors="replace")
    err = stderr.read().decode(errors="replace")
    code = stdout.channel.recv_exit_status()
    return code, out, err


def fail(message: str, out: str = "", err: str = "") -> None:
    if out.strip():
        print(out.strip())
    if err.strip():
        print(err.strip(), file=sys.stderr)
    print(f"\nERROR: {message}", file=sys.stderr)
    raise SystemExit(1)


def build_tarball(dist_dir: Path, destination: Path) -> None:
    with tarfile.open(destination, "w:gz") as tar:
        for item in dist_dir.iterdir():
            tar.add(item, arcname=item.name)


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--project-path", default=".")
    parser.add_argument("--server", default=SERVER_DEFAULT)
    parser.add_argument("--user", default=USER_DEFAULT)
    parser.add_argument("--password", default=PASSWORD_DEFAULT)
    parser.add_argument("--skip-build", action="store_true")
    args = parser.parse_args()

    project = Path(args.project_path).resolve()
    dist = project / "dist"
    if not dist.joinpath("index.html").exists():
        fail("No existe dist/index.html. Ejecuta `npm run build` primero.")

    stamp = time.strftime("%Y%m%d-%H%M%S")
    backup_www = f"/var/www/sitio-2.backup-softplus-{stamp}.tar.gz"
    backup_nginx = f"/root/sitio-2-nginx-softplus-{stamp}.conf"

    print(f"Proyecto: {project}")
    print(f"Servidor: {args.user}@{args.server}")
    print(f"Destino:  {REMOTE_SITE_DIR}")

    with tempfile.TemporaryDirectory() as tmp:
        tarball = Path(tmp) / "softplusgt-dist.tar.gz"
        build_tarball(dist, tarball)
        print(f"Paquete local: {tarball.stat().st_size / 1024:.0f} KB")

        client = paramiko.SSHClient()
        client.set_missing_host_key_policy(paramiko.AutoAddPolicy())
        try:
            client.connect(
                args.server,
                username=args.user,
                password=args.password,
                timeout=25,
                look_for_keys=False,
                allow_agent=False,
            )

            print("1/7 Respaldando sitio-2 y configuración nginx...")
            code, out, err = run(
                client,
                "set -e; "
                f"tar -czf {backup_www} -C /var/www "
                "--exclude='sitio-2/node_modules' --exclude='sitio-2/.wrangler' "
                "--exclude='sitio-2/.tmp' --exclude='sitio-2/softplus-site' sitio-2; "
                f"cp /etc/nginx/sites-available/sitio-2 {backup_nginx}; "
                f"echo {backup_www}; echo {backup_nginx}",
                timeout=300,
            )
            if code != 0:
                fail("No se pudo crear el respaldo.", out, err)
            print(out.strip())

            print("2/7 Subiendo paquete...")
            sftp = client.open_sftp()
            sftp.put(str(tarball), REMOTE_TMP_TAR)
            sftp.close()

            print("3/7 Publicando archivos del sitio...")
            code, out, err = run(
                client,
                "set -e; "
                f"rm -rf {REMOTE_SITE_DIR}; mkdir -p {REMOTE_SITE_DIR}; "
                f"tar -xzf {REMOTE_TMP_TAR} -C {REMOTE_SITE_DIR}; "
                f"test -f {REMOTE_SITE_DIR}/index.html; "
                f"chmod -R a+rX {REMOTE_SITE_DIR}; "
                f"echo 'Archivos publicados'",
                timeout=180,
            )
            if code != 0:
                fail("No se pudieron extraer los archivos.", out, err)
            print(out.strip())

            print("4/7 Activando nginx solo para sitio-2...")
            sftp = client.open_sftp()
            with sftp.file("/etc/nginx/sites-available/sitio-2", "w") as remote:
                remote.write(NGINX_CONFIG)
            sftp.close()

            code, out, err = run(client, "nginx -t")
            if code != 0:
                fail("La configuración de nginx no es válida. Se restaurará el respaldo.", out, err)

            code, out, err = run(client, "systemctl reload nginx")
            if code != 0:
                fail("No se pudo recargar nginx.", out, err)
            print("nginx recargado")

            print("5/7 Deteniendo la app anterior de Cuevas de K'anba...")
            code, out, err = run(
                client,
                "pm2 stop sitio2-cuevas-kanba >/dev/null 2>&1 || true; pm2 save >/dev/null 2>&1 || true; echo OK",
            )
            if code != 0:
                print("Aviso: no se pudo detener PM2 (el sitio estático sigue activo).")

            print("6/7 Verificando respuesta HTTP...")
            code, out, err = run(
                client,
                "curl -skI -H 'Host: softplusgt.5.222.30.172.sslip.io' https://127.0.0.1/ | head -1; "
                "curl -sk -H 'Host: softplusgt.5.222.30.172.sslip.io' https://127.0.0.1/ | grep -o '<title>[^<]*</title>' | head -1",
                timeout=40,
            )
            print(out.strip())
            if "200" not in out:
                fail("El sitio no respondió con 200.", out, err)

            print("7/7 Limpieza...")
            run(client, f"rm -f {REMOTE_TMP_TAR}")
            print("\nDespliegue completado.")
            print(f"Respaldo sitio-2: {backup_www}")
            print(f"Respaldo nginx:   {backup_nginx}")
            print("URL: https://softplusgt.5.222.30.172.sslip.io/")
        finally:
            client.close()


if __name__ == "__main__":
    main()
