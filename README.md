# Lista zadań (To-Do App)

Prosta aplikacja do zarządzania listą zadań (to-do) zbudowana w React + TypeScript + Vite,
z automatycznym zapisem zadań w `localStorage` przeglądarki.

## Funkcje

- Dodawanie, edycja, usuwanie i oznaczanie zadań jako ukończone
- Filtrowanie: wszystkie / aktywne / ukończone
- Czyszczenie ukończonych zadań
- Automatyczny zapis do `localStorage` po każdej zmianie, z informacją o statusie zapisu
- Wczytywanie zapisanych zadań przy starcie aplikacji

## Stos technologiczny

- **React 19** + **TypeScript** + **Vite**
- **Vitest** + **React Testing Library** — testy jednostkowe i komponentowe
- **Oxlint** — lintowanie kodu
- **Prettier** — formatowanie kodu

## Struktura projektu

```
src/
  components/    # Komponenty UI (TodoForm, TodoItem, TodoList, TodoFilters)
  hooks/         # useTodos — logika stanu i zapisu
  types/         # Typy współdzielone (Todo, TodoFilter)
  utils/         # todoStorage — warstwa dostępu do localStorage
  test/          # Konfiguracja środowiska testowego
```

## Wymagania

- Node.js 20+

## Instalacja

```bash
npm install
```

## Uruchomienie w trybie deweloperskim

```bash
npm run dev
```

## Testy

```bash
npm test              # jednorazowe uruchomienie wszystkich testów
npm run test:watch    # tryb watch podczas developmentu
npm run test:coverage # raport pokrycia kodu testami
```

## Jakość kodu

```bash
npm run lint          # lintowanie (Oxlint)
npm run typecheck     # sprawdzanie typów TypeScript
npm run format        # formatowanie kodu (Prettier)
npm run format:check  # sprawdzenie formatowania bez zmian w plikach
```

## Build produkcyjny

```bash
npm run build
npm run preview       # podgląd builda produkcyjnego lokalnie
```

## Uwagi dotyczące bezpieczeństwa i przechowywania danych

Dane zadań są przechowywane wyłącznie lokalnie w przeglądarce użytkownika (`localStorage`) —
aplikacja nie wysyła żadnych danych na zewnętrzny serwer. Warstwa zapisu (`src/utils/todoStorage.ts`)
zawiera walidację odczytywanych danych oraz obsługę błędów (np. wyłączony `localStorage`,
przekroczony limit pamięci, uszkodzone dane JSON), dzięki czemu awaria zapisu nie powoduje
niekontrolowanego błędu aplikacji.
