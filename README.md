# Todo List

A task management app built with React. Users can log in, add, edit and complete
todos, sort and search them, filter by status, and see their progress on a profile page.

Built as the final project of the Code the Dream React course.

## Screenshots

| Desktop | Mobile |
|---|---|
| ![Todos page on desktop](docs/screenshots/desktop.png) | ![Todos page on mobile](docs/screenshots/mobile.png) |

## Features

- Log in and log out with protected routes
- Add, edit and complete todos with instant UI updates
- Sort by creation date or title, ascending or descending
- Search todos by title (debounced to limit API calls)
- Filter by status: all, active, completed
- Pagination
- Profile page with todo statistics and completion progress
- Input validation with clear error messages
- Responsive layout for mobile, tablet and desktop
- Keyboard navigation and screen reader support

## Technologies Used

- **React 19** — useState, useEffect, useReducer, useContext, useMemo, useCallback, useRef
- **React Router 7** — client-side routing, protected routes, URL search params
- **CSS Modules** — component-scoped styling
- **Vite** — dev server and build tool
- **ESLint** — code quality

## Getting Started

### Prerequisites

- Node.js 18 or newer
- npm

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/fomichalekseiw-hue/todo-list.git
   cd todo-list
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file from the example and set the backend API URL:
   ```bash
   cp .env.example .env
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```
5. Open [http://localhost:3001](http://localhost:3001) in your browser.

## Available Scripts

| Script | What it does |
|---|---|
| `npm run dev` | Starts the development server with hot reload on port 3001 |
| `npm run build` | Builds the production version into the `dist` folder |
| `npm run preview` | Serves the production build locally for testing |
| `npm run lint` | Checks the code with ESLint |

## Design Decisions

- **CSS Modules.** Each component has its own `.module.css` file, so class names
  are scoped and never conflict. It works in Vite out of the box, with no extra
  dependencies.
- **Shared design tokens.** Colors and border radius are defined once as
  CSS variables in `index.css`. Each color has one role: blue for main actions,
  green for completed todos, red for errors.
- **Responsive layout.** Filters use a CSS grid that switches to one column on
  small screens, and buttons are at least 44px tall for touch.
- **Accessibility.** Every input has a label, keyboard focus is always visible,
  and errors are announced to screen readers.

## Future Improvements

- Mark completed todos as active again
- Delete todos
- Keep the user logged in after a page refresh
- Dark mode
- Unit tests with Vitest and React Testing Library
- Drag and drop to reorder todos

## License

This project is licensed under the [MIT License](LICENSE).

## Contact

Aleksei Fomich - [GitHub](https://github.com/fomichalekseiw-hue)