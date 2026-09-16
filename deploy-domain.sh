#!/bin/bash
# Deploy AR Investment Radar to investradar.alinarayev.com
# Usage: VPS_PASS='пароль' ./deploy-domain.sh

VPS_IP="164.92.248.246"
VPS_PASS="${VPS_PASS:-}"

echo "Building for domain (base /)..."
npm run build:domain

echo "Deploying to investradar.alinarayev.com..."
if [ -n "$VPS_PASS" ]; then
  sshpass -p "$VPS_PASS" ssh -o StrictHostKeyChecking=no root@$VPS_IP "mkdir -p /var/www/investradar.alinarayev.com"
  sshpass -p "$VPS_PASS" scp -o StrictHostKeyChecking=no -r dist/* root@$VPS_IP:/var/www/investradar.alinarayev.com/
else
  ssh root@$VPS_IP "mkdir -p /var/www/investradar.alinarayev.com"
  scp -r dist/* root@$VPS_IP:/var/www/investradar.alinarayev.com/
fi

echo "Done! App: https://investradar.alinarayev.com/"
