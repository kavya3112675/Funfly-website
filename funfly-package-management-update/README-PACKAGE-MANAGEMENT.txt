FUNFLY HOLIDAYS - PACKAGE MANAGEMENT UPDATE

This update adds admin package management backed by MongoDB:
- Add new tour packages
- Edit package name, category, duration, tag, image URL and per-person price
- Hide/show packages on the public website
- Delete packages
- Public package list refreshes from MongoDB
- Auto quotation uses the database price per person
- First database load seeds the existing 22 packages and their current prices

IMPORTANT BACKUP
Before replacing files, make a copy of your current project folder. Do not replace or delete backend/.env.

COPY THESE FILES INTO YOUR EXISTING PROJECT ROOT, KEEPING THE SAME FOLDER STRUCTURE:
- src/App.jsx
- src/App.css
- backend/server.js
- backend/controllers/packageController.js
- backend/routes/packageRoutes.js
- backend/models/TourPackage.js
- backend/models/PackageSeed.js
- backend/data/defaultPackages.js

Do NOT replace backend/.env. Existing backend dependencies are sufficient; no new npm package is required.

AFTER COPYING:
1. In PowerShell, go to the project root:
   cd D:\Funfly\funfly-website\funfly-website
2. Run frontend build:
   npm run build
3. If build succeeds, open a second PowerShell and run backend locally:
   cd backend
   npm run dev
4. Test the website locally. Login to Admin Dashboard and open Packages.
5. If everything works, commit and push the changed files. Render will deploy the backend and Vercel will deploy the frontend.

Do not push backend/.env or any Cloudinary/JWT/MongoDB secrets to GitHub.
