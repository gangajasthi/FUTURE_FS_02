# Mini CRM - Client Lead Management System

A lightweight Client Lead Management System built with plain HTML, CSS, and JavaScript.

## Features

- Admin login (demo credentials)
- Dashboard with lead statistics
- Lead table with search and filters
- Add, edit, view, and delete leads
- Lead detail drawer with status history and notes
- Toast notifications and UI animations
- Responsive layout (desktop, tablet, mobile)
- Data persistence using `localStorage`

## Demo Credentials

- Email: `admin@crm.com`
- Password: `admin123`

## Tech Stack

- HTML5
- CSS3
- Vanilla JavaScript
- Google Fonts (Inter)

## Project Structure

- `index.html` - App layout and UI containers
- `styles.css` - Full styling and responsive behavior
- `app.js` - Application logic, state, and localStorage CRUD

## Run Locally

1. Open `index.html` in a browser.
2. Log in with demo credentials.
3. Manage leads from the dashboard.

## Notes

- No backend is used.
- Seed leads are auto-loaded on first run if localStorage is empty.
- Login session is stored in `sessionStorage`.
