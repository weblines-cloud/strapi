#!/bin/sh
set -e

# Strapi needs six secrets. Missing ones get a random value so a first deploy
# starts, but random values change on every restart: admin and API logins
# stop working and encrypted tokens can't be read. Set all six in the console.
missing=""
for name in APP_KEYS API_TOKEN_SALT ADMIN_JWT_SECRET JWT_SECRET TRANSFER_TOKEN_SALT ENCRYPTION_KEY; do
  eval "value=\${$name:-}"
  if [ -z "$value" ]; then
    missing="$missing $name"
    rand="$(head -c 24 /dev/urandom | base64)"
    if [ "$name" = "APP_KEYS" ]; then rand="$rand,$(head -c 24 /dev/urandom | base64)"; fi
    export "$name=$rand"
  fi
done
if [ -n "$missing" ]; then
  echo "WARNING: not set:$missing. Using random values that change on every restart. Set them in the console (Variables)." >&2
fi

exec node node_modules/@strapi/strapi/bin/strapi.js start
