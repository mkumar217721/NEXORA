# NEXORA Production Deployment

## Architecture

- Frontend: Vite/React deployed to Vercel.
- Backend: Express/Mongoose deployed to Render.
- Database: MongoDB Atlas.
- AI: FastAPI Gemini service reachable by the backend through `AI_SERVICE_URL`.
- File storage: not production-ready yet; current resource, assignment, and printing fields store URLs only.

## MongoDB Atlas

1. Create a production database and database user.
2. Set `MONGO_URI` to the Atlas connection string, including the database name.
3. Allow the Render outbound IP range or use the Atlas documented access policy for your plan.
4. Do not commit the URI or credentials.

## Render backend

Create a Web Service from this repository. `render.yaml` sets the root directory to `backend`.

Required environment variables:

```text
NODE_ENV=production
PORT=10000
MONGO_URI=mongodb+srv://<user>:<password>@<cluster>/<database>?retryWrites=true&w=majority
JWT_SECRET=<random-secret-at-least-32-characters>
JWT_EXPIRES_IN=1d
CLIENT_URL=https://<your-vercel-project>.vercel.app
AI_SERVICE_URL=https://<your-gemini-service-host>
```

Build command: `npm ci`

Start command: `npm start`

Health check: `/api/health`

The health response must contain `"status":"OK"` and `"database":"connected"`.

### Provision the first admin

Run once from a secure machine with the production variables loaded:

```powershell
cd backend
$env:ADMIN_EMAIL="admin@your-college.edu"
$env:ADMIN_NAME="College Administrator"
$env:ADMIN_PASSWORD="<one-time-password-at-least-12-characters>"
npm run provision-admin
Remove-Item Env:ADMIN_EMAIL,Env:ADMIN_NAME,Env:ADMIN_PASSWORD
```

Do not add `ADMIN_*` values to Render after provisioning. Public signup creates students only; faculty and admin accounts must be provisioned or approved by an administrator.

## Vercel frontend

Import the repository into Vercel with the project root set to `frontend`.

Build command: `npm run build`

Output directory: `dist`

Set:

```text
VITE_API_URL=https://<your-render-service>.onrender.com/api
```

`frontend/vercel.json` preserves React Router routes on refresh.

After deployment, set the exact Vercel URL in the Render `CLIENT_URL` variable and redeploy the backend.

## Gemini service

The backend never exposes the Gemini key to the browser. The AI service requires:

```text
GEMINI_API_KEY=<new-Gemini-key>
GEMINI_MODEL=<currently-supported-Gemini-model>
```

Start the FastAPI service with:

```powershell
cd ai-service
python -m uvicorn main:app --host 0.0.0.0 --port 8000
```

Set its public HTTPS URL as Render's `AI_SERVICE_URL`. Do not deploy the key in frontend variables.

## Verification checklist

1. Open Vercel URL and register a student.
2. Log in and call `/api/auth/me`.
3. Open `/api/health`; confirm database status is connected.
4. Provision and log in as the admin.
5. Verify a student cannot access admin routes.
6. Create a subject and verify attendance persistence after refresh.
7. Verify Gemini through the authenticated assistant.
8. Test CORS only from the Vercel origin.

Deployment cannot be considered complete until these checks pass against the live URLs.
