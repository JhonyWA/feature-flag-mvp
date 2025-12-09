# Feature Flag System (Server + SDK + Simulation Page)

A lightweight and fully functional feature flag platform built with:

- **Node.js + Express**
- **PostgreSQL**
- **WebSockets for real-time updates**
- **A custom Feature Flag SDK**
- **A React Simulation Page demonstrating real usage**

This project is a complete feature flag MVP similar to LaunchDarkly, Flagsmith or Unleash, including real-time flag toggling and user feedback collection.

---

## 🚀 Architecture Overview

```
PostgreSQL (flags + feedback tables)
    ▲
    │ (auto-created on server startup)
    │
Backend Server (Node.js + Express + WebSocket)
    ├── REST API for managing flags
    ├── REST API for feedback
    ├── GET /sdk/flags  → consumed by SDK
    └── WebSocket "flag-updated" → real-time notifications
            ▲
            │ live updates
            │
Feature Flag SDK (JavaScript / TypeScript)
    ├── useFeatureFlag(key)
    └── sendFlagFeedback()
            ▲
            │
Simulation Page (React)
    └── Demonstrates Dark Mode flag + user feedback
```

---

## 🗄️ Database Setup (PostgreSQL via Docker)

Start PostgreSQL easily using Docker:

```bash
docker run --name featureflag-db \
  -e POSTGRES_USER=postgres \
  -e POSTGRES_PASSWORD=postgres \
  -e POSTGRES_DB=featureflag \
  -p 5432:5432 \
  -d postgres:15
```

### ✔ Automatic table creation  
When the backend starts, it automatically creates the required database tables if they do not exist.

Tables created:

```sql
CREATE TABLE flags (
  id SERIAL PRIMARY KEY,
  key VARCHAR(100) NOT NULL UNIQUE,
  enabled BOOLEAN NOT NULL DEFAULT FALSE,
  name VARCHAR(200),
  description TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE feedback (
  id SERIAL PRIMARY KEY,
  flag_id INTEGER NOT NULL REFERENCES flags(id) ON DELETE CASCADE,
  rating INTEGER NOT NULL CHECK (rating BETWEEN 1 AND 5),
  comment TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);
```

---

## 📦 Project Structure

```
feature-flag-mvp/
│
├── server/                  # Backend Node.js + Express
│   ├── app.js
│   ├── server.js
│   ├── flag/
│   ├── feedback/
│   ├── socket/
│   └── config/db.js
│
├── feature-flag-sdk/        # Custom JavaScript/TypeScript SDK
│   ├── src/
│   ├── dist/
│   └── package.json
│
└── simulation-page/         # React demo application
    ├── src/
    └── package.json
```

---

## 🔌 Backend Routes Overview (Full API)

### 📁 Flag Routes (`/api/flag`)

#### ✔ Create flag
```
POST /api/flag
```

#### ✔ List all flags
```
GET /api/flag
```

#### ✔ Delete flag
```
DELETE /api/flag/:key
```

#### ✔ Update flag
```
PUT /api/flag/:key
```

#### ✔ Get flag by key
```
GET /api/flag/:key
```

#### ✔ Toggle flag (includes WebSocket broadcast)
```
PATCH /api/flag/:id/toggle
```

On success, the backend also emits:

```
"flag-updated" → { key, enabled }
```

---

### ⭐ Feedback Routes (`/api/flag/:key/feedback`)

#### ✔ Create feedback  
```
POST /api/flag/:key/feedback
```

#### ✔ List feedback for a flag  
```
GET /api/flag/:key/feedback
```

#### ✔ Delete feedback  
```
DELETE /api/flag/:key/feedback/:id
```

---

## 📬 Postman Collection Included

This project includes:

```
FeatureFlagAPI.postman_collection.json
```

Contains:

- All flag endpoints  
- All feedback endpoints  
- Example request bodies  
- Preconfigured variables (`{{baseUrl}}`, `{{flagKey}}`)  

How to import:

1. Open **Postman**
2. Click **Import**
3. Select the file  
4. Enjoy all routes ready-to-use

---

## 🟢 Running the Backend

```bash
cd server
npm install
npm start
```

Runs at:
```
http://localhost:3000
```

---

## 🟡 Building the SDK

```bash
cd feature-flag-sdk
npm install
npm run build
```

This generates:

```
dist/
  - index.js
  - useFeatureFlag.js
  - FeatureFlagClient.js
  - *.d.ts
```

Exports:

- `useFeatureFlag(key)`
- `sendFlagFeedback({ flagKey, rating, comment })`
- `featureFlagClient`

---

## 🔵 Running the Simulation Page

```bash
cd simulation-page
npm install
npm install ../feature-flag-sdk
npm run dev
```

Runs at:
```
http://localhost:5173
```

Demo includes:

- Real-time dark mode toggle  
- Feedback submission  
- Clean UI for testing new flags  

---

## 🧠 How the SDK Works

### `useFeatureFlag(key)`
- Loads flags from `/sdk/flags`
- Subscribes to WebSocket events
- Auto-updates UI on flag changes

### `sendFlagFeedback()`
Sends feedback to:

```
POST /api/flag/:flagKey/feedback
```

### WebSocket  
The backend emits:

```
"flag-updated"
```

SDK reloads the flags when this happens.

---

## 🎮 Demo Flow

1. Start backend  
2. Start simulation page  
3. Toggle `background_darkmode`  
4. UI updates instantly  
5. Submit feedback  
6. Stored in PostgreSQL  

---

## 📄 License

MIT — Free to use and modify.
