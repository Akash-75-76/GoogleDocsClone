# Google Docs Clone (MERN + Quill)

A simple real-time collaborative text editor inspired by Google Docs, built using the MERN stack and Quill.js.

---

## Tech Stack
- React (Create React App)
- Quill.js
- Socket.IO
- Node.js
- MongoDB
- Mongoose

---

## Features
- Real-time document editing
- Multiple users can edit the same document
- Rich text editor (Quill)
- Auto-save to MongoDB
- Unique document URLs

---

## Run Locally

### Clone the repo
```bash
git clone <your-repo-url>
cd google-docs-clone

## Backend
cd server
npm install

Create .env inside server/:

MONGO_URI=mongodb://127.0.0.1:27017/google_docs_clone

mongod
npm start


Frontend
cd client
npm install
npm start
