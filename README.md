# JobRadar – AI-Powered Recruitment Platform

**JobRadar** est une plateforme intelligente de recrutement qui facilite la mise en relation entre candidats et recruteurs grâce à l'intelligence artificielle, au traitement des CV et au matching entre profils et offres d'emploi.

## Fonctionnalités principales

### Espace candidat
- Création de compte et authentification.
- Importation de CV au format PDF.
- Consultation et recherche d'offres d'emploi.
- Matching intelligent entre le profil et les offres.
- Suivi des candidatures.
- Accompagnement avec un coach intelligent.

### Espace recruteur
- Gestion des offres d'emploi.
- Création et modification des annonces.
- Consultation des candidatures.
- Suivi des recrutements.

### Intelligence artificielle
- Extraction et analyse des compétences.
- Génération d'embeddings pour la représentation sémantique des profils et des offres.
- Matching et recommandation de postes.
- Architecture RAG et base de données vectorielle.
- Intégration de modèles de langage locaux via Ollama.
- Collecte d'offres depuis des plateformes externes.

## Technologies utilisées

| Partie | Technologies |
|---|---|
| Frontend | React, Vite, JavaScript, Axios |
| Backend | Python, FastAPI |
| Base de données | PostgreSQL, SQLAlchemy |
| Intelligence artificielle | Sentence Transformers, Transformers, PyTorch |
| RAG et recherche vectorielle | LangChain, ChromaDB |
| LLM | Ollama |
| Sécurité | JWT, Passlib |

## Architecture du projet

```text
JobRadar/
├── backend/
│   ├── app/
│   │   ├── core/
│   │   ├── models/
│   │   ├── routers/
│   │   ├── schemas/
│   │   ├── services/
│   │   └── main.py
│   └── data/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   └── styles/
│   └── package.json
├── requirements.txt
├── .env.example
└── README.md
```

## Installation et lancement

### 1. Cloner le projet

```bash
git clone https://github.com/oussamaelazirhi/JobRadar.git
cd JobRadar
```

### 2. Configurer le backend

```bash
python -m venv venv
```

Activer l'environnement virtuel sous Windows :

```powershell
venv\Scripts\activate
```

Installer les dépendances :

```bash
pip install -r requirements.txt
```

Créer un fichier `.env` à partir de `.env.example`, puis configurer la connexion PostgreSQL.

### 3. Lancer le backend

```bash
uvicorn app.main:app --reload --app-dir backend
```

Documentation API : `http://127.0.0.1:8000/docs`

### 4. Lancer le frontend

Dans un autre terminal :

```bash
cd frontend
npm install
npm run dev
```

## Configuration

Les informations sensibles doivent être définies dans le fichier `.env` local.

Ne jamais publier ce fichier sur GitHub.

## Auteur

Projet développé par **Oussama El Azirhi** .

GitHub : [oussamaelazirhi](https://github.com/oussamaelazirhi)