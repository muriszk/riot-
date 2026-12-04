# AGENTS.md

## Repository layout
- Monorepo with two independent apps: `Front-end/` (active Vite + React app) and `Back-end/riot/` (Spring Boot Maven scaffold). There is no root build; run commands inside the relevant app directory.
- Root `README.md` is a placeholder; product/architecture details for the web app are in `Front-end/README.md`.

## Front-end (`Front-end/`)
- Stack: React 19 + Vite 7 + React Router 7, plain CSS. No ESLint/TypeScript/test setup; `npm run build` is the main automated verification.
- Commands (run in `Front-end/`):
  - `npm install`
  - `npm run dev` (Vite, port fixed to `5173` in `vite.config.js`)
  - `npm run build`
  - `npm run preview`
- Architecture is MVVM under `src/`: `models/` (domain/constants/calcs) + `services/storageService.js` (localStorage, auth, CRUD, sync) + `viewmodels/` (per-screen state/derived data/actions; `AuthViewModel.jsx` owns session; `useReviews.js` subscribes via `useSyncExternalStore`) + `views/pages` and `views/components` (render/bind only) + `utils/`.
- Keep dependency direction View -> ViewModel -> Model/service. Do not call `storageService` directly from `views/`; add or extend a viewmodel.
- Local-only app (no backend API). State persists in browser `localStorage` (`neonoir.*.v1` keys). It intentionally starts empty (no seeded users/reviews): create an account at `/cadastro`, then register reviews at `/registrar`. `storageService.init()` runs on boot (`src/main.jsx`) and clears the old demo-data storage version.
- `prototipação.pen` is a design prototype asset, not application source.

## Back-end (`Back-end/riot/`)
- Minimal Spring Boot scaffold (Java 21, `spring-boot-starter-parent` 4.2.0, Maven wrapper). Code is just `dev.riot.riot.RiotApplication` plus a default `@SpringBootTest` context-load test; `src/main/resources/application.properties` only sets `spring.application.name`.
- Commands (run in `Back-end/riot/`): `mvnw.cmd spring-boot:run`, `mvnw.cmd test`, `mvnw.cmd package` (use `./mvnw` on Unix shells).
- `pom.xml` includes `spring-boot-starter-data-jpa` but no JDBC driver or datasource configuration; expect app/context startup to fail until a datasource is configured or the dependency is adjusted.
