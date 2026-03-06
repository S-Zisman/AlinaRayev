#!/bin/bash
# Deploy AR Investment Radar to VPS
# Usage: ./deploy.sh [VPS_IP]
# Set VPS_IP and VPS_PASS as env vars or pass IP as argument

VPS_IP="${1:-164.92.248.246}"
VPS_PASS="${VPS_PASS:-}"

echo "Building..."
npm run build

echo "Deploying to $VPS_IP..."
if [ -n "$VPS_PASS" ]; then
  sshpass -p "$VPS_PASS" ssh -o StrictHostKeyChecking=no root@$VPS_IP "mkdir -p /var/www/ar-investment-radar/AlinaRyaev"
  sshpass -p "$VPS_PASS" scp -o StrictHostKeyChecking=no -r dist/* root@$VPS_IP:/var/www/ar-investment-radar/AlinaRyaev/
else
  ssh root@$VPS_IP "mkdir -p /var/www/ar-investment-radar/AlinaRyaev"
  scp -r dist/* root@$VPS_IP:/var/www/ar-investment-radar/AlinaRyaev/
fi

echo "Done! App: http://$VPS_IP/AlinaRyaev/"
