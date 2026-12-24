#!/bin/sh
# Chạy cả 11 nhóm kiểm thử cùng lúc cho nhanh.
cd "$(dirname "$0")/.." || exit 1
for n in 1 2 3 4 5 6 7 8 9 10 11; do node tests/kiem-thu.js $n > "/tmp/km_$n.txt" 2>&1 & done
wait
for n in 1 2 3 4 5 6 7 8 9 10 11; do cat "/tmp/km_$n.txt"; done
