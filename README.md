# Industrial Material Classification Workspace

A modern React + TypeScript application for reviewing, classifying, and managing industrial material data.

This project was developed as part of the Siemens Frontend Engineering Assignment and demonstrates modern frontend architecture, state management, localization, automated testing, and responsive user interface design.

---

## Screenshots

| Dashboard | Projects |
|----------|----------|
| ![](docs/dashboard.png) | ![](docs/projects.png) |

| Workspace | History |
|-----------|---------|
| ![](docs/workspace.png) | ![](docs/history.png) |

---

# Features

## Dashboard

- Classification overview
- Project progress statistics
- Projects requiring attention
- Recent classification activity
- Responsive KPI cards

## Projects

- AG Grid powered project list
- Search and filtering
- URL synchronized filters
- Browser Back/Forward support
- Loading, empty and error states

## Classification Workspace

- Material classification
- Inline editing
- Automatic draft saving
- Validation
- Unsaved change tracking
- Review workflow

## History

- Classification history
- Filtering
- Excel export

## General

- English / Turkish localization
- Light / Dark theme
- Responsive layout
- Accessible UI
- Unit testing
- End-to-end testing

---

# Tech Stack

## Frontend

- React 19
- TypeScript
- Vite

## UI

- Siemens Industrial Experience (iX)
- AG Grid Community

## Routing

- React Router

## Server State

- TanStack Query

## Client State

- Zustand

## Internationalization

- react-i18next

## Testing

- Vitest
- React Testing Library
- Playwright

---

# Project Structure

```
src
│
├── app
├── assets
├── features
│   ├── dashboard
│   ├── history
│   ├── materials
│   └── projects
│
├── i18n
├── layouts
├── mocks
├── routes
├── services
├── shared
└── test
```

The project follows a feature-based architecture where each feature owns its components, hooks, services, styles, and types.

---

# Design Decisions

## Feature-Based Architecture

The application is organized by business features instead of file types. This keeps related logic together and improves scalability.

## TanStack Query

TanStack Query manages asynchronous server state including dashboard statistics, projects, and history.

Benefits:

- Request caching
- Background refetching
- Simplified loading and error handling

## Zustand

Editable material drafts are stored separately using Zustand.

The store tracks:

- edited materials
- changed material IDs
- autosave revisions
- save status

This prevents unnecessary coupling between editable state and fetched API data.

## URL-Synchronized Filters

Project filters are synchronized with URL query parameters.

Advantages include:

- Shareable URLs
- Browser Back/Forward support
- Persistent filters after refresh

## AG Grid

AG Grid provides:

- Virtualization
- Sorting
- Filtering
- Pagination
- High performance for large datasets

---

# Internationalization

Supported languages:

- English
- Turkish

Localization is implemented using **react-i18next**.

The selected language is stored in Local Storage and restored automatically.

---

# Autosave

Material changes are automatically saved.

The autosave mechanism:

- tracks draft revisions
- prevents stale responses from overwriting newer edits
- provides saving indicators
- handles save failures gracefully

---

# Validation

Materials are validated before review.

Validation rules include:

- Required category
- Positive quantity
- Comment length
- Rejection comment requirement

Review is disabled until all validation issues are resolved.

---

# Accessibility

The application includes:

- Semantic HTML
- Keyboard navigation
- Visible focus indicators
- Accessible form labels
- Responsive layouts

---

# Testing

## Unit Tests

Implemented using:

- Vitest
- React Testing Library

Covered functionality includes:

- validation logic
- Zustand draft store
- reusable components
- workspace actions

## End-to-End Tests

Implemented using Playwright.

Covered user workflows include:

- Dashboard loading
- Project search
- URL synchronization
- Workspace navigation
- History filtering
- Language switching

---

# Installation

```bash
git clone https://github.com/Furkan02124/material-classification-workspace.git

cd material-classification-workspace

npm install
```

---

# Development

```bash
npm run dev
```

---

# Production Build

```bash
npm run build
```

---

# Lint

```bash
npm run lint
```

---

# Unit Tests

```bash
npm run test:run
```

---

# End-to-End Tests

```bash
npm run test:e2e
```

---

# Future Improvements

Potential future enhancements include:

- Backend integration
- Authentication
- Optimistic updates
- Role-based authorization
- Bulk editing
- Audit logging
- Real-time collaboration

---

## License

This project was created exclusively for the Siemens Frontend Engineering
Assignment. It is not currently distributed under an open-source license.