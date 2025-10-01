#!/bin/bash

# Script per il deploy su container e VM Linux

echo "Inizio del processo di deploy..."

# Aggiornamento pacchetti
echo "Aggiornamento dei pacchetti..."
sudo apt update && sudo apt upgrade -y

# Installazione dipendenze
echo "Installazione delle dipendenze..."
sudo apt install -y docker.io docker-compose curl git

# Clonazione del repository
echo "Clonazione del repository..."
if [ ! -d "Gestione-assett-main" ]; then
  git clone https://github.com/V-L-A-T/Gestione-assett-main.git
else
  echo "Repository già clonato. Aggiornamento..."
  cd Gestione-assett-main
  git pull
  cd ..
fi

# Configurazione Docker
echo "Configurazione di Docker..."
cd Gestione-assett-main
docker-compose down
docker-compose up -d --build

# Verifica dello stato del container
echo "Verifica dello stato del container..."
docker ps

echo "Deploy completato con successo!"
