# FastAPI + Preact MVC Auth

A simple web application demonstrating MVC architecture with FastAPI backend and Preact frontend, featuring user authentication and book management.

## Features

- User authentication with session-based login
- Book management (add and view books)
- MVC architecture with separated business logic
- Preact frontend with components
- SQLite-based storage using Python's shelve

## Project Structure

```
├── main.py                 # FastAPI application entry point
├── controllers/
│   └── web_controller.py   # HTTP request handlers
├── models/
│   └── books_service.py    # Business logic for book operations
├── views/
│   ├── index.html          # Main application page
│   ├── login.html          # Login page
│   ├── css/
│   │   └── styles.css      # Application styles
│   └── js/
│       ├── main.js         # Main JavaScript entry point
│       ├── components/     # Preact components
│       │   ├── BookForm.js
│       │   ├── BookList.js
│       │   └── UserWelcome.js
│       └── libraries/      # Third-party libraries
└── books.db               # Shelve database file (auto-created)
```

## Getting Started

### Prerequisites

- Python 3.7+
- pip

### Installation

1. Clone or download this repository
2. Install dependencies:
   ```bash
   pip install fastapi uvicorn
   ```

### Running the Application

```bash
python main.py
```

The application will start on `http://localhost:8000`

### Default Users

- Username: `mark`, Password: `pass123`
- Username: `luke`, Password: `pass456`

## API Endpoints

- `GET /` - Main application page (requires authentication)
- `GET /login` - Login page
- `POST /login` - Handle login form submission
- `GET /logout` - Logout and clear session
- `GET /api/user` - Get current user information
- `POST /books` - Add a new book (requires authentication)
- `GET /api/books` - Get all books (requires authentication)

## Architecture

This application follows the MVC (Model-View-Controller) pattern:

- **Models** (`models/books_service.py`): Contains business logic for book operations
- **Views** (`views/`): HTML templates and frontend components
- **Controllers** (`controllers/web_controller.py`): Handles HTTP requests and responses

```
  Libraries:

  1. preact-min.js
    - Minified Preact library (version 10.4.7)
    - Lightweight React alternative (~3KB)
    - Provides components, rendering, hooks support
  2. preact-min-hooks.js
    - Preact hooks (useState, useEffect, etc.)
    - Enables functional component state management
    - Includes: useState, useEffect, useContext, useMemo, etc.
  3. htm-min.js
    - HTM (Hyperscript Tagged Markup) version 3.0.4
    - Allows JSX-like syntax without build step
    - Enables htmlHello` template literals

  Custom State Management:

  4. simple-store.js
    - Custom-written lightweight state management
    - Alternative to Redux/Context for simple apps
    - Features:
        - setState(newState) - Update state
      - getState() - Get current state
      - subscribe(listener) - Watch state changes
      - reset() - Reset to initial state
    - Exports genericStore instance used across your app

  Your Architecture:

  This setup gives you:
  - React-like development without build tools
  - Component-based architecture with Preact
  - Modern hooks (useState, useEffect)
  - JSX-like templates with HTM
  - Centralized state with custom SimpleStore

  It's a clever "buildless" React-like stack that runs directly in
  browsers!
```

The frontend uses Preact for component-based UI with a simple state management system.
