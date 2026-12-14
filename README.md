# Personal Task Manager

A task manager built with React, Vite and Tailwind CSS. Create an account, log in, and plan your day with prioritised tasks and a live progress tracker.
https://personaltaskmanagerreact.vercel.app/

## Features

- **Authentication:** sign up with validation (unique username, matching passwords) and log in with a show/hide password toggle
- **Protected routes:** the dashboard is only available when logged in, and the session survives a refresh
- **Dashboard:** greeting based on the time of day, a live clock and date, and a progress card
- **Tasks:**
  - Add tasks with High, Medium or Low priority
  - Tick tasks off, edit them inline, or delete them
  - Filter by All, To do or Done, and search by text
  - Clear all completed tasks in one click
- **Persistence:** users and each user's tasks are saved in the browser with localStorage
- **Responsive:** works on desktop and mobile

## Tech stack

- React
- Vite
- Tailwind CSS
- React Router
- Font Awesome icons

## Getting started

```bash
# clone the repo
git clone https://github.com/nithya037/Personal_Task_Manager_React.git
cd Personal_Task_Manager_React

# install dependencies
npm install

# start the dev server
npm run dev
```

Then open http://localhost:5173.

## Demo accounts

| Username | Password |
|----------|----------|
| nithya   | 123      |
| raju     | 123      |

## Project structure

```
src/
├── components/   # Header, Card, AddToDoForm, TodoList, ToDoItems, ...
├── hooks/        # useLocalStorage
├── pages/        # Login, Signup, Landing
├── App.jsx       # routes and auth state
└── main.jsx
```

## Notes

This is a learning project. Passwords are stored as plain text in localStorage, so don't use real passwords. A production version would need a backend with hashed passwords.


# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.


