# Student Coursework Management Web App

A full-stack MERN web app for managing student coursework, built with MongoDB, Express, React, and Node.js. Students can create, view, edit, and delete coursework tasks and track their progress by updating each task’s status.

[View the project showcase on LinkedIn](https://lnkd.in/p/gkeA4sVk)

![Add Task page with title and description fields](docs/add-task.png)

## Features

- Add, view, edit, and delete coursework tasks.
- Track tasks as Pending, Running, Completed, or Failed.
- View tasks in order, with the newest first.
- Validate task inputs and show feedback after changes.

## Tech stack

| Layer | Technologies |
| --- | --- |
| Frontend (`client/`) | React, Vite, React Router, Tailwind CSS, Zod |
| API (`api/`) | Node.js, Express, Mongoose |
| Database | MongoDB |

## Run locally

You’ll need Node.js 22.12 or newer, npm, and a running MongoDB database.

```bash
git clone https://github.com/githubashmit/Mern-arproject.git
cd Mern-arproject
```

Create `api/.env` with the settings below. This example uses a local MongoDB server. For Atlas, use your cluster’s connection string and make sure Atlas allows connections from your machine.

```dotenv
PORT=3000
MONGODB_CONN=mongodb://127.0.0.1:27017/coursework
```

**Terminal 1 — API** (from the repository root)

```bash
cd api
npm ci
npm start
```

Wait for `Database connected.` before using the app.

**Terminal 2 — Client** (from the repository root)

```bash
cd client
npm ci
npm run dev
```

Open the URL Vite prints, usually [http://localhost:5173](http://localhost:5173/). Vite forwards local `/api` requests to the API on port 3000. If PowerShell blocks `npm`, use `npm.cmd` in the commands above.

## API routes

| Method | Route | Purpose |
| --- | --- | --- |
| GET | `/api/task/get-all-task` | List tasks |
| GET | `/api/task/show-task/:taskid` | Read a task |
| POST | `/api/task/create-task` | Create a task |
| PUT | `/api/task/update-task/:taskid` | Update a task |
| DELETE | `/api/task/delete-task/:taskid` | Delete a task |

## Production build

Set `VITE_API_BASE_URL` to your deployed API URL with the `/api` suffix before running `npm run build` in `client/`. The output is in `client/dist/`. Configure your static host to serve `index.html` for React Router routes and allow the deployed client origin in the Express CORS configuration.
