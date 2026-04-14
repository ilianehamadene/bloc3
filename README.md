# Jaydee Kanban — API

## Présentation

**Jaydee Kanban** est une API REST développée pour l'entreprise Jaydee, spécialisée dans la fabrication de pièces plastiques par injection. Elle permet de gérer un tableau Kanban pour le suivi des ordres de fabrication (OFs) en production.

L'API est construite avec **Node.js / Express**, connectée à une base de données **MongoDB**, et déployable via **Docker**.

---

## Stack technique

| Technologie | Rôle |

| Node.js 20 + TypeScript | Runtime et langage |
| Express 5 | Framework HTTP |
| MongoDB + Mongoose | Base de données |
| JWT + bcryptjs | Authentification |
| Zod | Validation des entrées |
| Helmet | Sécurité des en-têtes HTTP |
| express-rate-limit | Protection brute-force |
| Pino | Logging structuré |
| Vitest + Supertest | Tests d'intégration |
| Docker | Conteneurisation |

---

## Structure du projet

```
src/
├── config/         # env, db, logger
├── controllers/    # logique métier
├── middlewares/    # auth JWT, erreurs, validation
├── models/         # Column, OF, User
├── routes/         # endpoints API
├── app.ts          # configuration Express
└── main.ts         # point d'entrée
tests/
├── setup.ts        # MongoDB Memory Server
├── helpers.ts      # factories de test
├── columns.test.ts # tests routes colonnes
├── ofs.test.ts     # tests routes OFs
└── auth.test.ts    # tests authentification
```

---

## Installation et exécution

### Prérequis
- Node.js 20+
- Docker (optionnel)

### En local

```bash
# 1. Cloner le projet
git clone https://github.com/votre-repo/jaydee-kanban.git
cd jaydee-kanban

# 2. Installer les dépendances
npm install

# 3. Créer le fichier .env
cp .env.example .env

# 4. Lancer en développement
npm run dev

# 5. Ou en production
npm run build && npm start
```

### Avec Docker

```bash
docker build -t jaydee-kanban .

docker run -p 3000:3000 \
  -e MONGODB_URI=mongodb://host.docker.internal:27017/visiplus \
  -e JWT_SECRET=votre-secret-32-caracteres \
  -e JWT_EXPIRES_IN=7d \
  -e "CORS_ORIGIN=*" \
  -e NODE_ENV=production \
  jaydee-kanban
```

---

## Tests

```bash
# Lancer tous les tests
npm test

# Avec couverture de code
npm run test:coverage
```

Les tests utilisent **MongoDB Memory Server** — aucune installation de MongoDB requise.

**Résultats : 43 tests passent** répartis sur 4 fichiers de test.

---

## Endpoints principaux

| Méthode | Route | Auth | Description |
|---|---|---|---|
| POST | `/api/auth/register` | Non | Créer un compte |
| POST | `/api/auth/login` | Non | Se connecter |
| GET | `/api/columns` | Oui | Lister les colonnes |
| POST | `/api/columns` | Oui | Créer une colonne |
| GET | `/api/ofs` | Oui | Lister les OFs |
| POST | `/api/ofs` | Oui | Créer un OF |
| PATCH | `/api/ofs/:id/move` | Oui | Déplacer un OF |
| GET | `/health` | Non | État du serveur |

---

## Sécurité

- **Helmet** — protection des en-têtes HTTP (clickjacking, XSS, MIME sniffing)
- **express-rate-limit** — 100 requêtes max par IP toutes les 15 minutes
- **JWT** — toutes les routes privées exigent un token valide (`401` sinon)
- **bcryptjs** — mots de passe hashés avec un coût de 10
- **Zod** — validation stricte de toutes les entrées utilisateur

---

