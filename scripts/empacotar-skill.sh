#!/bin/sh
# Gera baixar/muito-texto-nem-vou-ler.zip, a skill para enviar no claude.ai.
# Rode da raiz do repositório depois de mudar skill/muito-texto-nem-vou-ler/SKILL.md.
set -e
cd "$(dirname "$0")/.."
rm -f baixar/muito-texto-nem-vou-ler.zip
cd skill
zip -q -X -r ../baixar/muito-texto-nem-vou-ler.zip muito-texto-nem-vou-ler -x '*.DS_Store'
echo "Pronto: baixar/muito-texto-nem-vou-ler.zip"
