FUNFLY HOLIDAYS - ADMIN GALLERY PHOTO UPLOAD UPDATE

FILES
- src/App.jsx and src/App.css: replace these inside your existing src folder.
- backend/: merge/replace the included backend files into your existing backend folder.
- Do NOT replace backend/.env. Keep your existing MongoDB URI, JWT secret and admin credentials.

INSTALL BACKEND PACKAGES
Open a new PowerShell terminal:
  cd D:\Funfly\funfly-website\funfly-website\backend
  npm install cloudinary multer

CLOUDINARY SETUP (required for actual photo uploads)
1. Create a free account at https://cloudinary.com/ and open the Cloudinary Console.
2. Copy Cloud Name, API Key and API Secret.
3. Local development: add these 3 variables to backend/.env (do not send them in chat or commit them to GitHub):
   CLOUDINARY_CLOUD_NAME=...
   CLOUDINARY_API_KEY=...
   CLOUDINARY_API_SECRET=...
4. Render: open your backend service > Environment and add the same three variables there.
5. Save changes in Render so the backend redeploys.

LOCAL TEST
Terminal 1 (frontend): npm run dev from project root.
Terminal 2 (backend): cd backend; npm run dev.
Open website > Footer > Admin Login > Photo Gallery tab > choose a JPG/PNG/WEBP image (max 10 MB) > Upload Photo.

DEPLOY
After local testing:
  git add src/App.jsx src/App.css backend/server.js backend/package.json backend/models/GalleryPhoto.js backend/controllers/galleryController.js backend/routes/galleryRoutes.js
  git commit -m "Add admin photo gallery uploads"
  git push origin main
Render will deploy backend; Vercel will deploy frontend.

SECURITY
- Keep backend/.env private; never upload it to GitHub or share Cloudinary API Secret.
- Only authenticated admins can upload or delete photos.
- Public visitors can only read the gallery.
