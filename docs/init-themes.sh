#!/bin/bash

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

DOCS_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

echo -e "${BLUE}╔════════════════════════════════════════╗${NC}"
echo -e "${BLUE}║   Initialisation des Thèmes Hugo       ║${NC}"
echo -e "${BLUE}╚════════════════════════════════════════╝${NC}\n"

# Create themes directory
mkdir -p "$DOCS_DIR/themes"

# Check and download Relearn theme
if [ ! -d "$DOCS_DIR/themes/hugo-theme-relearn" ]; then
    echo -e "${YELLOW}Téléchargement du thème Relearn...${NC}"
    git clone --depth 1 https://github.com/McShelby/hugo-theme-relearn.git "$DOCS_DIR/themes/hugo-theme-relearn"
    if [ $? -eq 0 ]; then
        echo -e "${GREEN}✓ Thème Relearn téléchargé avec succès${NC}"
    else
        echo -e "${RED}✗ Erreur lors du téléchargement du thème Relearn${NC}"
        exit 1
    fi
else
    echo -e "${GREEN}✓ Thème Relearn déjà présent${NC}"
fi

echo -e "${GREEN}✓ Initialisation complétée${NC}"
echo -e "${YELLOW}Vous pouvez maintenant lancer: ./manage-docs.sh dev${NC}"
