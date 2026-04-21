# Fund X - Backend (Minimal scaffold)

This is a minimal Express + Mongoose scaffold to provide APIs for the user panel.

Setup

1. From `frontend-todo/backend/` run:

```powershell
npm install
```

2. Create a `.env` file with `MONGO_URI` (defaults to `mongodb://127.0.0.1:27017/fundx`) and optionally `PORT`.

3. Start server:

```powershell
npm run dev
# or
npm start
```

Available APIs (read-only for user panel)

- `GET /api/funds`
- `GET /api/funds/:id`
- `GET /api/schemes`
- `GET /api/projects`
- `GET /api/notices`
- `GET /api/work-photos`
- `POST /api/complaints` (multipart form, field name `photos` for files)
- `GET /api/complaints/:id`

Notes

- Uploaded files are stored in `backend/uploads/` and served at `/uploads/<filename>`.
- This scaffold is intentionally minimal — adapt models and controllers to match your admin schema.
