# Dlubal Chatbot Web Application

## Projektübersicht

Eine moderne Chatbot-Webapplikation als Nachfolger von "Mia" (Dlubal AI Assistant). Die Anwendung bietet eine dreispaltige Benutzeroberfläche inspiriert von der Claude Code Extension in VS Code.

## Technologie-Stack

| Bereich | Technologie |
|---------|-------------|
| Framework | React 18+ mit Vite |
| Sprache | TypeScript (strict mode) |
| Styling | Tailwind CSS |
| State Management | Zustand (leichtgewichtig, TypeScript-freundlich) |
| Routing | React Router v6 |
| HTTP Client | Axios / Fetch API |
| i18n | react-i18next |
| Icons | Lucide React |
| Build Tool | Vite |

## Backend-Integration

- **REST API**: CRUD-Operationen für Konversationen, Benutzer, Prompts
- **n8n Webhooks**: Chatbot-Nachrichten-Verarbeitung und AI-Responses
- **WebSocket** (optional): Echtzeit-Streaming der AI-Antworten

## UI-Layout (3 Spalten)

```
┌─────────────────────────────────────────────────────────────────┐
│                         Header / Navbar                          │
├──────────────┬─────────────────────────┬────────────────────────┤
│              │                         │                        │
│  SIDEBAR     │     MAIN CHAT PANEL     │    RIGHT PANEL         │
│  (Historie)  │                         │                        │
│              │  ┌───────────────────┐  │  ┌──────────────────┐  │
│  □ Chat 1    │  │ AI: Willkommen... │  │  │ Vordefinierte    │  │
│  □ Chat 2    │  │                   │  │  │ Prompts          │  │
│  ■ Chat 3    │  │ User: Frage...    │  │  │                  │  │
│  □ Chat 4    │  │                   │  │  │ □ Prompt 1       │  │
│              │  │ AI: Antwort...    │  │  │ □ Prompt 2       │  │
│  + Neuer     │  │                   │  │  │ □ Prompt 3       │  │
│    Chat      │  └───────────────────┘  │  ├──────────────────┤  │
│              │                         │  │ Quellenangaben   │  │
│              │  ┌───────────────────┐  │  │                  │  │
│              │  │ Nachricht eingeben│  │  │ 📄 Quelle 1      │  │
│              │  │ [         ] [➤]   │  │  │ 📄 Quelle 2      │  │
│              │  └───────────────────┘  │  └──────────────────┘  │
│              │                         │                        │
└──────────────┴─────────────────────────┴────────────────────────┘
```

### Panel-Beschreibungen

1. **Sidebar (Links - 280px)**
   - Liste aller Konversationen mit Titel und Datum
   - Suchfeld für Konversationen
   - "Neuer Chat" Button
   - Benutzer-Avatar und Einstellungen unten

2. **Main Chat Panel (Mitte - flex)**
   - Nachrichtenverlauf mit Unterscheidung User/AI
   - Markdown-Rendering für AI-Antworten
   - Code-Highlighting
   - Eingabefeld mit Send-Button
   - Typing-Indikator während AI antwortet

3. **Right Panel (Rechts - 320px)**
   - **Oberer Bereich**: Vordefinierte Prompts/Quick Actions
   - **Unterer Bereich**: Quellenangaben der letzten AI-Antwort
   - Collapsible auf Mobile

## Features

### Kernfunktionen
- [x] Konversations-Historie
- [x] Echtzeit-Chat mit AI
- [x] Markdown/Code-Rendering
- [x] Vordefinierte Prompts
- [x] Quellenangaben anzeigen
- [x] Neue Konversation starten
- [x] Konversation löschen/umbenennen

### UI/UX Features
- [x] Dark/Light Mode Toggle
- [x] Responsive Design (Mobile: Panels als Drawer)
- [x] Keyboard Shortcuts (Enter = Senden, Strg+N = Neuer Chat)
- [x] Auto-Scroll bei neuen Nachrichten
- [x] Typing-Animation für AI-Antworten

### Mehrsprachigkeit (i18n)
Unterstützte Sprachen:
- 🇩🇪 Deutsch (de)
- 🇬🇧 English (en)
- 🇫🇷 Français (fr)
- 🇪🇸 Español (es)
- 🇮🇹 Italiano (it)
- 🇵🇱 Polski (pl)
- 🇨🇿 Čeština (cs)

### Authentifizierung
- Login/Logout
- Session-Persistierung
- Geschützte Routen
- Benutzer-spezifische Konversationen

## Design System

### Farben (Dlubal Corporate)

```css
/* Light Mode */
--primary: #0066B3;        /* Dlubal Blau */
--primary-dark: #004C8C;
--primary-light: #3399CC;
--background: #FFFFFF;
--surface: #F5F7FA;
--text-primary: #1A1A1A;
--text-secondary: #666666;
--border: #E0E0E0;
--success: #28A745;
--error: #DC3545;
--warning: #FFC107;

/* Dark Mode */
--primary: #3399CC;
--primary-dark: #0066B3;
--background: #1A1A2E;
--surface: #252542;
--text-primary: #FFFFFF;
--text-secondary: #B0B0B0;
--border: #3A3A5A;
```

### Typography
- Font Family: `Inter, system-ui, sans-serif`
- Code Font: `JetBrains Mono, monospace`

### Breakpoints
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## Projektstruktur

```
src/
├── assets/              # Bilder, Fonts, etc.
├── components/          # Wiederverwendbare Komponenten
│   ├── ui/              # Basis-UI-Komponenten (Button, Input, etc.)
│   ├── chat/            # Chat-spezifische Komponenten
│   ├── sidebar/         # Sidebar-Komponenten
│   └── layout/          # Layout-Komponenten
├── hooks/               # Custom React Hooks
├── i18n/                # Übersetzungsdateien
│   ├── locales/
│   │   ├── de.json
│   │   ├── en.json
│   │   └── ...
│   └── config.ts
├── pages/               # Seiten-Komponenten
├── services/            # API-Services
│   ├── api.ts           # Axios-Instanz
│   ├── chatService.ts   # Chat API
│   ├── authService.ts   # Auth API
│   └── n8nService.ts    # n8n Webhook Integration
├── store/               # Zustand Stores
│   ├── chatStore.ts
│   ├── authStore.ts
│   └── uiStore.ts
├── types/               # TypeScript Typen
├── utils/               # Hilfsfunktionen
├── App.tsx
├── main.tsx
└── index.css            # Tailwind imports
```

## API-Endpunkte (geplant)

### REST API
```
GET    /api/conversations          # Liste aller Konversationen
POST   /api/conversations          # Neue Konversation
GET    /api/conversations/:id      # Einzelne Konversation
PUT    /api/conversations/:id      # Konversation aktualisieren
DELETE /api/conversations/:id      # Konversation löschen

GET    /api/prompts                # Vordefinierte Prompts
POST   /api/auth/login             # Login
POST   /api/auth/logout            # Logout
GET    /api/auth/me                # Aktueller Benutzer
```

### n8n Webhooks
```
POST   /webhook/chat               # Nachricht an AI senden
       Body: { conversationId, message, userId }
       Response: { response, sources }
```

## Entwicklungsbefehle

```bash
# Installation
npm install

# Entwicklungsserver
npm run dev

# Build
npm run build

# Linting
npm run lint

# Type Check
npm run type-check

# Tests
npm run test
```

## Nächste Schritte

1. [ ] Projekt-Setup mit Vite + React + TypeScript
2. [ ] Tailwind CSS konfigurieren mit Dlubal-Farben
3. [ ] Basis-Layout mit 3 Panels erstellen
4. [ ] UI-Komponenten entwickeln
5. [ ] Zustand Stores einrichten
6. [ ] i18n-Setup mit react-i18next
7. [ ] Dark/Light Mode implementieren
8. [ ] Chat-Funktionalität entwickeln
9. [ ] n8n Webhook-Integration
10. [ ] Authentifizierung hinzufügen
11. [ ] Mobile Responsive optimieren
12. [ ] Testing und QA

## Notizen

- Orientierung an Claude Code Extension für modernes Chat-UI
- Dlubal Corporate Design beibehalten
- Performance: Lazy Loading für große Konversationen
- Accessibility: ARIA-Labels, Keyboard-Navigation
