# Kółko i krzyżyk

Gra w kółko i krzyżyk w React + TypeScript + Tailwind CSS (Vite).

## Funkcje

- tryb dla dwóch graczy na jednym urządzeniu oraz gra z komputerem (poziom łatwy lub trudny, trudny nie przegrywa),
- licznik wyników (X, O, remisy) zapisywany w przeglądarce,
- cofanie ruchu, podświetlenie zwycięskiej linii, wynik pod planszą bez zasłaniania gry,
- obsługa klawiatury: `1`–`9` stawia znak, `U` lub `Ctrl+Z` cofa ruch, `N` zaczyna nową grę,
- etykiety dla czytników ekranu i ograniczenie animacji przy `prefers-reduced-motion`.

## Uruchomienie

Wymagany Node.js 20+.

```bash
npm install
npm run dev      # serwer deweloperski na http://localhost:3000
npm test         # testy logiki gry (Vitest)
npm run build    # sprawdzenie typów i build produkcyjny do dist/
```

## Struktura

- `App.tsx` – stan gry, tryby, skróty klawiszowe,
- `components/` – plansza, pole, tablica wyników, komunikat o wyniku,
- `lib/game.ts` – logika gry i ruchy komputera (minimax), testy w `lib/game.test.ts`.
