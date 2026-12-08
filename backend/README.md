# LostLink backend

Extract the backend folder into your LostLink clone, alongside frontend, while on the backend branch.

## Run on Windows

From the repository root in PowerShell:

```powershell
cd backend
npm.cmd install
Copy-Item .env.example .env
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
```

If you already have a .env file, keep it and add any missing settings. Paste the generated value after JWT_SECRET= in .env. If you use MongoDB Atlas, replace MONGODB_URI with your connection string and specify the lostlink database. The example URI uses a local MongoDB server.

```powershell
npm.cmd run dev
```

In another PowerShell terminal, test the public list:

```powershell
(Invoke-WebRequest -UseBasicParsing http://localhost:5000/api/items).Content
```

An empty database returns an empty JSON array. You can also open the URL in your browser.

## Frontend API contract

Use http://localhost:5000/api from the frontend running at http://localhost:5173. Send JSON bodies with Content-Type: application/json. For protected routes, send Authorization: Bearer TOKEN.

| Method and route | Request | Response |
| --- | --- | --- |
| POST /api/auth/register | name, email, password | 201, { token, user } |
| POST /api/auth/login | email, password | 200, { token, user } |
| GET /api/items | Public | Array of item objects |
| POST /api/items | Signed in, item fields | 201, created item |
| GET /api/items/my-reports | Signed in | Array of the user's items |
| GET /api/items/:id | Public | Item object |
| PUT /api/items/:id | Report owner, fields to change | Updated item |
| DELETE /api/items/:id | Report owner | { message } |

User objects contain _id, name and email. Item objects contain _id, title, category, description, location, date, contact, type, status and reportedBy. reportedBy is set from the signed-in user's token and is returned as an ID string. For creation, send title, category, description, location, date (YYYY-MM-DD), contact and type (Lost or Found). Status defaults to Open. Use PUT with {"status":"Resolved"} to resolve a report. Errors return { message }. Contact is included in public item responses, so use demo contact details when testing.

Once your local checks pass, commit backend/ and push your backend branch:

```powershell
cd ..
git add -- backend
git diff --cached --name-only
git commit -m "Add LostLink backend API"
git push -u origin backend
```
