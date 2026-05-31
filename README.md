# Burger Max Project

This workspace has been reorganized into a split frontend/backend structure.

## Structure
- `frontend/public/index.html` serves as the main site entry point.
- `frontend/assets/css/main.css` contains the site styles.
- `frontend/assets/js/main.js` contains the interactive frontend bootstrap.
- `frontend/components`, `frontend/pages`, `frontend/hooks`, `frontend/utils`, and `frontend/services` contain the starter modular folders.
- `backend/` contains the Express API scaffold with routes, controllers, middleware, models, and services.

## Run instructions
1. Install Node.js and npm on this machine.
2. From the backend folder, run `npm install`.
3. Start the backend with `npm run dev`.
4. Serve the frontend using a static server such as `npx serve frontend/public`.
