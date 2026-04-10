# Eventify Lite Backend

## Setup

Beginner PostgreSQL import guide:
- See `import_guide_pgsql.md`

1. Copy `.env.example` to `.env`.
2. Update PostgreSQL credentials in `.env`.
3. Run dependencies:

```bash
npm install
```

4. Start server:

```bash
npm run dev
```

Server default URL: `http://localhost:5000`

## Notes

- Tables (`events`, `tickets`) are created automatically on server startup.
- API endpoints follow the SRS document:
  - `GET /events`
  - `GET /events/:id`
  - `POST /events`
  - `PUT /events/:id`
  - `DELETE /events/:id`
  - `GET /tickets`
  - `POST /tickets`
