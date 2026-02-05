# Plan refaktoryzacji – Projekt ToDo

## Analiza wykonana

### Backend

| Plik | Status | Uwagi |
|------|--------|-------|
| `server.js` | ✅ OK | Poprawna struktura, middleware w dobrej kolejności |
| `todoController.js` | ✅ OK | Walidacja, obsługa błędów |
| `todoRoutes.js` | ✅ OK | Proste, czytelne |
| `Todo.js` (model) | ✅ Naprawiono | `description` – zmiana z `required: true` na `default: ''` |
| `todoService.js` | ✅ OK | Czysta logika biznesowa |

### Frontend

| Plik | Status | Uwagi |
|------|--------|-------|
| `App.jsx` | ✅ Ulepszono | `useCallback` dla handlerów, powiadomienia przy błędach |
| `Notification.jsx` | ✅ Przepisano | Toast top-right, animacja z prawej |
| `TodoForm.jsx` | ✅ Ulepszono | Opis opcjonalny, walidacja tytułu |
| `TodoItem.jsx` | ✅ OK | - |
| `TodoList.jsx` | ✅ OK | - |
| `api.js` | ✅ Ulepszono | `VITE_API_URL`, timeout, nagłówki |
| `index.css` | ✅ Ulepszono | Płynniejsze animacje, naprawione kodowanie |

---

## Zmiany wprowadzone

### 1. Toast notifications
- **Pozycja:** góra strony, prawa strona (`top: 5rem`, `right: 1.5rem`)
- **Animacja:** wjazd z prawej (`slideInFromRight`), `cubic-bezier(0.34, 1.56, 0.64, 1)`
- **Czas:** 3,5 s
- **Dostępność:** `role="alert"`, `aria-hidden` na ikonie

### 2. Płynność
- `scroll-behavior: smooth` na `html`
- Transitions na kartach: `transform`, `border-color`, `box-shadow`
- `will-change: transform` na kartach
- Animacja formularza: `cubic-bezier` zamiast `ease-out`

### 3. Błędy i spójność
- Model Todo: `description` opcjonalne (domyślnie `''`)
- Formularz: opis opcjonalny, walidacja tylko tytułu
- Powiadomienia przy błędach: delete, update
- `useCallback` dla `showNotification`, `clearNotification`, `handleClickOutside`

### 4. API
- `VITE_API_URL` dla produkcji
- Timeout 10 s
- Nagłówek `Content-Type: application/json`

---

## Plan dalszej refaktoryzacji (opcjonalnie)

### Faza 1 – Backend
1. **Nodemon** – `npm i -D nodemon`, skrypt `"dev": "nodemon src/server.js"`
2. **Walidacja** – np. Joi/Zod dla `req.body` w osobnym middleware
3. **Logowanie** – morgan lub pino
4. **Testy** – Jest + Supertest dla endpointów

### Faza 2 – Frontend
1. **Kontekst powiadomień** – `NotificationContext` zamiast props drilling
2. **React Query / SWR** – cache, retry, optymistyczne aktualizacje
3. **Lazy loading** – `React.lazy` dla mniejszych bundle’y
4. **Error boundary** – globalna obsługa błędów React

### Faza 3 – Architektura
1. **Typy** – migracja na TypeScript (backend + frontend)
2. **ESLint/Prettier** – wspólna konfiguracja
3. **Docker** – `docker-compose` dla dev
4. **CI/CD** – GitHub Actions (lint, testy, build)

---

## Struktura plików (zalecana)

```
backend/
├── src/
│   ├── config/
│   │   └── db.js          # Konfiguracja MongoDB
│   ├── controllers/
│   ├── middlewares/
│   │   ├── errorHandler.js
│   │   └── validateRequest.js
│   ├── models/
│   ├── routes/
│   ├── services/
│   └── server.js
├── tests/
└── .env.example

frontend/
├── src/
│   ├── components/
│   ├── context/
│   │   └── NotificationContext.jsx
│   ├── hooks/
│   ├── services/
│   ├── utils/
│   └── App.jsx
└── .env.example            # VITE_API_URL=http://localhost:5000/api
```

---

## Priorytety

| Priorytet | Zadanie | Szacowany czas |
|-----------|---------|----------------|
| Wysoki | Nodemon w backendzie | 5 min |
| Wysoki | Kontekst powiadomień | 30 min |
| Średni | React Query / SWR | 1 h |
| Średni | Walidacja (Joi/Zod) | 45 min |
| Niski | TypeScript | 2–4 h |
| Niski | Docker | 1 h |
