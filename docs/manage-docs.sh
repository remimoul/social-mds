#!/bin/bash

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

DOCS_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

echo -e "${BLUE}╔════════════════════════════════════════╗${NC}"
echo -e "${BLUE}║   Documentation Inter-Meg Management   ║${NC}"
echo -e "${BLUE}╚════════════════════════════════════════╝${NC}\n"

# Function to show help
show_help() {
    echo -e "${YELLOW}Usage:${NC} $0 [COMMAND]\n"
    echo -e "${YELLOW}Commands:${NC}"
    echo -e "  ${GREEN}init${NC}         - Initialiser les thèmes Hugo"
    echo -e "  ${GREEN}dev${NC}          - Lancer le serveur de développement"
    echo -e "  ${GREEN}build${NC}        - Builder la documentation (production)"
    echo -e "  ${GREEN}serve${NC}        - Servir la documentation compilée"
    echo -e "  ${GREEN}clean${NC}        - Nettoyer les fichiers générés"
    echo -e "  ${GREEN}deploy${NC}       - Build et déployer"
    echo -e "  ${GREEN}watch${NC}        - Surveiller les changements"
    echo -e "  ${GREEN}help${NC}         - Afficher cette aide\n"
}

# Function to initialize themes
init() {
    echo -e "${GREEN}Initialisation des thèmes...${NC}"
    cd "$DOCS_DIR"
    bash ./init-themes.sh
}

# Function for dev server
dev() {
    echo -e "${GREEN}Lancement du serveur de développement...${NC}"
    cd "$DOCS_DIR"
    docker-compose up -d hugo-dev
    echo -e "${GREEN}✓ Serveur lancé sur http://localhost:1313${NC}"
    echo -e "${YELLOW}Appuyez sur Ctrl+C pour arrêter${NC}"
    docker-compose logs -f hugo-dev
}

# Function for building
build() {
    echo -e "${GREEN}Build de la documentation...${NC}"
    cd "$DOCS_DIR"
    docker-compose run --rm hugo-dev hugo -d public/
    if [ $? -eq 0 ]; then
        echo -e "${GREEN}✓ Build réussi${NC}"
        echo -e "${YELLOW}Fichiers générés dans: $DOCS_DIR/public/${NC}"
    else
        echo -e "${RED}✗ Erreur lors du build${NC}"
        exit 1
    fi
}

# Function for serving
serve() {
    echo -e "${GREEN}Lancement du serveur Nginx...${NC}"
    cd "$DOCS_DIR"
    
    # Build first if needed
    if [ ! -d "$DOCS_DIR/public" ]; then
        echo -e "${YELLOW}Dossier public non trouvé, build en cours...${NC}"
        build
    fi
    
    docker-compose up -d nginx
    echo -e "${GREEN}✓ Serveur lancé sur http://localhost:8080${NC}"
}

# Function for cleaning
clean() {
    echo -e "${YELLOW}Nettoyage des fichiers générés...${NC}"
    cd "$DOCS_DIR"
    docker-compose down 2>/dev/null
    rm -rf public resources/_gen
    echo -e "${GREEN}✓ Nettoyage terminé${NC}"
}

# Function for deployment
deploy() {
    echo -e "${GREEN}Préparation du déploiement...${NC}"
    build
    echo -e "${YELLOW}En attente du déploiement CI/CD...${NC}"
    echo -e "${GREEN}✓ Les fichiers sont prêts pour le déploiement${NC}"
}

# Function for watching
watch() {
    echo -e "${GREEN}Surveillance des changements...${NC}"
    cd "$DOCS_DIR"
    docker-compose run --rm hugo-dev hugo server --bind 0.0.0.0 --baseURL http://localhost:1313 --watch
}

# Main logic
case "${1:-help}" in
    init)
        init
        ;;
    dev)
        dev
        ;;
    build)
        build
        ;;
    serve)
        serve
        ;;
    clean)
        clean
        ;;
    deploy)
        deploy
        ;;
    watch)
        watch
        ;;
    help|--help|-h)
        show_help
        ;;
    *)
        echo -e "${RED}Commande inconnue: $1${NC}\n"
        show_help
        exit 1
        ;;
esac
