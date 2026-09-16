# Archive — AR Investment Radar

Frozen **16 Sep 2026**. Static quiz at **https://investradar.alinarayev.com** on droplet **Alina-Raev** (`164.92.248.246`), path `/var/www/investradar.alinarayev.com`. Not moving to Cloudflare.

Marketing site for the same domain is a different repo: `S-Zisman/alina-raev-site`.

## Revive later

1. `npm ci && npm run build:domain`
2. Copy `dist/` to the nginx `root` (see `nginx-investradar.conf`).
3. Certbot `-d investradar.alinarayev.com`. DNS: A `investradar` → VPS IPv4 (see `DNS_SETUP.md`).
