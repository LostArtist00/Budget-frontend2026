# Coinly

A simple budget tracker built with Vue 3 as a semester project.


## Live version

https://lostartist00.github.io/Budget-frontend2026/

## Features

- Dashboard with balance, income and expenses overview, and savings goals summary
- Transactions: add, edit, delete, search, filter and sort; export the current view to CSV; full keyboard control (Enter to edit, Escape to close)
- Budgets: a total monthly budget plus monthly limits per category with progress bars
- Goals: savings goals with contributions and progress tracking
- Reports: monthly summary and spending by category
- Settings: currency, light/dark theme, JSON backup export/import, restore demo data, clear data
- All data is stored in the browser (localStorage), it survives refreshes

## Tech stack

- Vue 3 (Composition API)
- TypeScript
- Vue Router
- Pinia
- Bootstrap 5
- Vuetify (dialogs and snackbars)
- Vite

## Run locally

```
npm install
npm run dev
```

## Build

```
npm run build
```