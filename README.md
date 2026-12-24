# JNV Siddharthnagar Digital Campus — frontend starter

This is the first runnable frontend milestone for the approved light, bilingual, text-branded design.

## Included
- Responsive public homepage
- English/Hindi language switch with preference saved in browser local storage
- Login screen (demo only; no authentication backend)
- Alumni dashboard shell with responsive sidebar
- React + TypeScript + Vite + React Router
- Tailwind CSS foundation and shared design tokens/styles

## Run locally
Requirements: Node.js 20.19+ or 22.12+ recommended.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (normally http://localhost:5173).

## Production build
```bash
npm run build
npm run preview
```

## Important
This is a frontend prototype, not a production-ready authenticated portal. The login form deliberately does not authenticate. Dashboard figures and event information are illustrative sample content. No API, database, role enforcement, payment or student data is connected.

Before production:
1. Agree API contracts and identity/permission model with the backend.
2. Implement secure authentication and session handling.
3. Replace sample data with API-backed queries.
4. Complete student safeguarding and privacy controls.
5. Add automated unit, accessibility and end-to-end tests.
6. Configure deployment, HTTPS, environment variables and monitoring.

## Design decisions
- Light theme only
- English and Hindi
- Balanced institutional and community tone
- Text-based JNV Siddharthnagar Digital Campus branding
- Navy/neutral palette with restrained muted-gold accent reserved for future use
# AlumniPortalJNVSN
