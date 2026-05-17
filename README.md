# Gestione Farmaci

Applicazione Electron per la gestione dei farmaci con database SQLite.

## Requisiti

- **Node.js** (v14 o superiore) - [Download](https://nodejs.org/)
- **npm** (viene installato con Node.js)

## Installazione e Avvio

### 1. Clonare il repository

```bash
git clone https://github.com/TUO-USERNAME/gestione-farmaci.git
cd gestione-farmaci
```

Sostituisci `TUO-USERNAME` con il tuo username GitHub.

### 2. Installare le dipendenze

```bash
npm install
```

Questo installerà:
- **Electron** - Framework per applicazioni desktop
- **SQLite3** - Database locale

### 3. Avviare l'applicazione

```bash
npm start
```

L'applicazione si aprirà automaticamente.

## Build (Creazione eseguibile)

Per creare un eseguibile standalone (`.exe` su Windows):

```bash
npm run build
```

L'eseguibile verrà creato in `dist/`.

## Struttura del Progetto

- `main.js` - Processo principale di Electron
- `preload.js` - Script di preload per sicurezza
- `renderer.js` - Logica dell'interfaccia
- `index.html` - Interfaccia UI
- `style.css` - Stili
- `database.js` - Gestione del database SQLite
- `farmaci.db` - Database SQLite (creato al primo avvio)

## Note

- Il database `farmaci.db` viene creato automaticamente al primo avvio
- Tutte le dipendenze devono essere reinstallate su ogni nuovo PC con `npm install`
