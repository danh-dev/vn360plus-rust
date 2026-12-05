#!/usr/bin/env bash
# Chép tài nguyên nguồn của Saola ra nơi phục vụ: public/static/saola/ (URL /static/saola/...).
# Nguồn: resources/saola/web/assets (dùng chung của context) rồi themes/default/assets (đè lên).
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p public/static/saola
rsync -a resources/saola/web/assets/ public/static/saola/
rsync -a resources/saola/web/themes/default/assets/ public/static/saola/
