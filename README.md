# Dev Task Board

A responsive personal Kanban board built with modern JavaScript, HTML, CSS and a minimal Node.js static server. Create, move and delete tasks across three columns, with persistence in browser local storage.

## Run locally

Requires Node.js 20+. No external dependencies.

```sh
npm start
npm test
```

Open http://localhost:3000. Set the PORT environment variable to change the port. The server listens on the local loopback interface only.

## Architecture

`board.mjs` contains pure task operations; `app.mjs` handles rendering and browser persistence; `server.mjs` serves an explicit list of assets. Task titles are rendered as text rather than HTML.

## Limitations and next steps

This is a single-user local prototype: no login, shared workspace or server-side database. Clearing browser storage removes saved tasks. Add a backend, authentication and integration tests to evolve it into a collaborative board.
