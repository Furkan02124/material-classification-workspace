# Industrial Material Classification Workspace

A modern React + TypeScript application for reviewing, classifying, and managing industrial material data.

Built as part of the Siemens Frontend Engineering Assignment using React, Siemens Industrial Experience (iX), AG Grid, TanStack Query, Zustand, and Playwright.

---

## Features

### Dashboard

- Classification overview
- Project progress statistics
- Projects requiring attention
- Recent classification activity
- Responsive KPI cards

### Projects

- Project list with AG Grid
- Search and filtering
- URL-synchronized filters
- Browser Back/Forward support
- Empty and error states

### Classification Workspace

- Material classification table
- Inline editing
- Automatic draft saving
- Validation feedback
- Review workflow
- Unsaved change tracking

### History

- Classification history
- Filtering
- Excel export
- Responsive data table

### General

- English / Turkish localization
- Dark / Light theme
- Responsive layout
- Accessible UI
- Unit tests
- End-to-end tests

---

# Tech Stack

## Frontend

- React 19
- TypeScript
- Vite

## UI

- Siemens Industrial Experience (iX)
- AG Grid Community

## State Management

### Server State

- TanStack Query

### Client State

- Zustand

## Routing

- React Router

## Internationalization

- react-i18next

## Testing

- Vitest
- React Testing Library
- Playwright

---

# Architecture

The application separates responsibilities into feature-based modules.

```
src
│
├── app
├── assets
├── features
│   ├── dashboard
│   ├── history
│   ├── materials
│   ├── projects
│   └── review
│
├── i18n
├── routes
├── services
├── shared
└── test
```

Each feature owns its own:

- components
- hooks
- pages
- services
- types
- styles

Shared utilities are located under the `shared` directory.

---

# Design Decisions

## Feature-Based Architecture

The project follows a feature-first folder structure rather than organizing by file type. This keeps related components, hooks, services, and styles together, improving scalability and maintainability.

## TanStack Query

TanStack Query manages server state, including:

- project loading
- history retrieval
- dashboard statistics

This provides caching, background refetching, and simplified loading/error handling.

## Zustand

Zustand manages editable classification drafts because they represent local UI state rather than server state.

The draft store tracks:

- edited materials
- changed material IDs
- revision numbers
- autosave state

This keeps editable state isolated from fetched API data.

## URL-Synchronized Filters

Project filters are synchronized with URL query parameters.

Benefits:

- Shareable URLs
- Browser Back/Forward support
- Persistent filtering after refresh

## AG Grid

AG Grid was selected for displaying industrial datasets due to its:

- virtualization
- sorting
- filtering
- pagination
- performance with large datasets

---

# Internationalization

The application supports:

- English
- Turkish

Localization is implemented using **react-i18next**.

Supported content includes:

- navigation
- dashboard
- projects
- workspace
- history
- validation messages

Language preference is persisted using Local Storage.

---

# Autosave

Material edits are automatically saved after changes.

The autosave system:

- tracks draft revisions
- prevents stale save responses from overwriting newer edits
- provides visual saving indicators
- reports save failures

---

# Validation

Materials are validated before review.

Validation includes:

- required category
- positive quantity
- comment length
- rejection comment requirements

The Review action remains disabled until all validation errors are resolved.

---

# Accessibility

The application includes:

- keyboard navigation
- semantic headings
- labeled form controls
- visible focus states
- accessible buttons
- responsive layouts

---

# Responsive Design

The application has been tested across multiple viewport sizes including:

- Desktop
- Tablet
- Small laptop

Layouts adapt using CSS Grid and Flexbox while maintaining usability.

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

Covered workflows include:

- dashboard loading
- project search
- browser history
- workspace navigation
- history filtering
- language switching

---

# Installation

```bash
git clone <repository-url>

cd material-classification-workspace

npm install
```

---

# Development

```bash
npm run dev
```

---

# Build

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
npx playwright test
```

---

# Future Improvements

Potential future enhancements include:

- real backend integration
- authentication
- optimistic updates
- role-based authorization
- advanced filtering
- bulk editing
- audit logging
- WebSocket live collaboration

---

# License

This project was created for the Siemens Frontend Engineering Assignment.