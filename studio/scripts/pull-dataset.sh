#!/bin/sh
set -eu

cd "$(dirname "$0")/.."
mkdir -p .sanity

sanity datasets export production .sanity/production.tar.gz --overwrite

if sanity datasets list | grep -qx development; then
  sanity datasets delete development --force
fi

sanity datasets create development --visibility public
sanity datasets import .sanity/production.tar.gz --dataset development --replace
