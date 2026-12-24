# CharityApp (Charity Locator)

A web app for *gemachs*, community charities that lend items such as baby gear, furniture and clothing.
People search for an item and contact the charity that has it. Charity managers log in to manage their inventory and mark items as loaned or returned.

**Live site:** https://charityapp-site.onrender.com (hosted on Render's free tier, so the first load can take up to a minute)

The interface is in Hebrew (right-to-left).

## Screenshots

| Search with filters | Item details and contact |
|---|---|
| ![Search page](docs/screenshots/search.png) | ![Item details](docs/screenshots/item-details.png) |

**Manager inventory page**

![Manager dashboard](docs/screenshots/manager-dashboard.png)

*The screenshots use made-up demo data.*

## Features

**For people looking for an item**
- No account needed: the search page is open to everyone.
- Search by free text, and filter by category, charity and status (available or loaned).
- Open an item to see its full description and the charity's phone number and email.

**For charity managers**
- Register with an existing charity, or create a new charity while registering.
- Log in and see only your own charity's items.
- Add, edit and delete items, and mark an item as loaned or returned with one click.

## Tech stack

| Part | Technology |
|---|---|
| Frontend | React (Create React App), React Router |
| Backend | Node.js, Express |
| Database | PostgreSQL (Supabase in production) |
| Authentication | bcrypt password hashing, JSON Web Tokens (JWT) |
| End-to-end tests | Python, Selenium |
| Hosting | Render |

## How it works

```
React app  ──HTTP + JSON──▶  Express API  ──SQL──▶  PostgreSQL
(browser)                    (Render)               (Supabase)
```

- The React app calls the API through one module, `charity-frontend/src/api/api.js`.
- The Express API has three route groups: search (public), customer register and login, and manager routes under `/api/managers`.
- All SQL queries use parameters (`$1`, `$2`) instead of building strings, which prevents SQL injection.

### Manager authorization

1. On login, the server checks the password against the bcrypt hash in the `managers` table.
2. If it matches, the server returns a signed JWT that holds the manager's id and charity id, valid for 8 hours.
3. The React app stores the token and sends it in the `Authorization: Bearer <token>` header of every manager request.
4. The `requireManager` middleware (`charity-backend/middleware/requireManager.js`) verifies the token's signature and expiry. If the token is missing or invalid, the server answers 401 and the app returns to the login page.
5. Each item route takes the charity id from the verified token, never from the request. Edit and delete run `... WHERE id = $1 AND charityid = $2`, so a manager cannot change another charity's items.

## Project structure

```
charity-backend/    Express API
  app.js            server entry point
  db.js             PostgreSQL connection pool
  middleware/       requireManager (JWT check)
  routes/           auth, search and manager routes
charity-frontend/   React app
  src/api/api.js    all calls to the API
  src/pages/        search, login, register and manager pages
db/                 database schema and migrations
tests/              Selenium end-to-end tests
docs/screenshots/   images for this README
```

## Running locally

You need Node.js 18 or later and a PostgreSQL database. The backend connects over SSL, so use a database that accepts SSL connections, such as a free Supabase project.

**1. Create the tables**

```bash
psql "<your database URL>" -f db/schema.sql
```

**2. Start the backend**

Create `charity-backend/.env`:

```
DATABASE_URL=<your database URL>
JWT_SECRET=<a long random string>
```

```bash
cd charity-backend
npm install
node app.js
```

The API runs on http://localhost:3000.

**3. Start the frontend**

Create `charity-frontend/.env`:

```
PORT=3001
REACT_APP_API_URL=http://localhost:3000
```

```bash
cd charity-frontend
npm install
npm start
```

Open http://localhost:3001.

## Secrets

The code contains no passwords or keys. The backend reads them from environment variables: `charity-backend/.env` locally (ignored by git), and the backend service's Environment settings on Render.

| Variable | What it is |
|---|---|
| `DATABASE_URL` | PostgreSQL connection string, including the database password |
| `JWT_SECRET` | Signs the manager tokens |

To change the database password, reset it in Supabase, update `DATABASE_URL` on Render, and redeploy the backend. Changing `JWT_SECRET` logs out every manager, because existing tokens no longer verify.

An early commit contained the database password by mistake. It was moved to an environment variable, and the password was replaced in December 2026.

## Tests

The `tests` folder has five Selenium end-to-end tests written in Python. Each one opens Chrome and uses the site the way a person would:

| File | What it checks |
|---|---|
| `test_manager_flow.py` | Manager registration with a new charity, login, and adding an item |
| `test_manager_edit.py` | Editing an item |
| `test_manager_delete.py` | Deleting an item, including the confirmation dialog |
| `test_client_search.py` | Entering as a customer and searching for an item, without logging in |
| `test_client_contact.py` | Opening an item and seeing the charity's contact details |

```bash
pip install selenium webdriver-manager
python tests/test_manager_flow.py
```

The tests run against the live site (`BASE_URL` at the top of each file). The manager tests create test accounts and items there.

## Known limitations

- Anyone can register as a manager of an existing charity by entering its id. A real system would need an invitation or an approval step.
- Loans are arranged outside the app: the customer contacts the charity, and the manager marks the item as loaned.
- `CharityDetails.jsx`, `BorrowModal.jsx` and the `charities.js` and `items.js` routes are an unfinished charity page and borrow flow. They are not connected to the running server.
- Customer register and login pages exist (`/register`, `/login`) but the welcome page does not link to them, because searching needs no account. They are a base for personal features such as reservations.
- The tests are not yet configurable to run against a local copy.

## Team

Course project by a team of three. I (Ohad Kahlon) built most of the system: the Express server, the manager area (login, tokens, item management), the search page, deployment to Render and the Selenium tests. Teammates contributed smaller parts, such as the charity details page.
