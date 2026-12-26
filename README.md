# Kółko i krzyżyk

Gra w kółko i krzyżyk w React + TypeScript + Tailwind CSS (Vite).

## Funkcje

- tryb dla dwóch graczy na jednym urządzeniu oraz gra z komputerem (poziom łatwy lub trudny, trudny nie przegrywa),
- licznik wyników (X, O, remisy) zapisywany w przeglądarce,
- cofanie ruchu, podświetlenie zwycięskiej linii, wynik pod planszą bez zasłaniania gry,
- obsługa klawiatury: `1`–`9` stawia znak, `U` lub `Ctrl+Z` / `Cmd+Z` cofa ruch, `N` zaczyna nową grę,
- etykiety dla czytników ekranu i ograniczenie animacji przy `prefers-reduced-motion`.

## Zagraj online i zainstaluj

Gra jest publikowana na GitHub Pages: https://jynq.github.io/jyn-kolko-krzyrzyk/

To aplikacja PWA, więc można ją zainstalować i grać bez internetu:

- Android / Chrome / Edge: menu przeglądarki → „Zainstaluj aplikację” (lub ikona instalacji w pasku adresu),
- iPhone / iPad (Safari): Udostępnij → „Do ekranu początkowego”.

Każdy push na `main` buduje i wdraża grę automatycznie (`.github/workflows/deploy.yml`).

## Uruchomienie

Wymagany Node.js 22.12+.

```bash
npm install
npm run dev      # serwer deweloperski na http://localhost:3000
npm test         # testy (Vitest)
npm run build    # sprawdzenie typów i build produkcyjny do dist/
```

## Struktura

- `App.tsx` – stan gry, tryby, skróty klawiszowe,
- `components/` – plansza, pole, tablica wyników, komunikat o wyniku,
- `lib/game.ts` – logika gry i ruchy komputera (minimax), testy w `lib/game.test.ts`.
