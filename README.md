# 🚀 CipherStudio

CipherStudio is a full-stack browser-based React IDE that lets you write, preview, and manage React projects directly in your browser. Think of it as a lightweight CodeSandbox or StackBlitz alternative with live preview and project persistence.



## ✨ Features

- **Live React Editing**: Write React code and see changes instantly
- **File Management**: Create, edit, rename, and delete project files
- **Project Persistence**: Save projects to localStorage and MongoDB
- **Modern UI**: Clean 3-panel layout with dark/light theme support
- **Responsive Design**: Works on desktop and tablet screens

## 🛠️ Tech Stack

### Frontend
- React 18 with Vite
- Sandpack React (live code editing & preview)
- CSS Modules for styling
- React Icons
- Axios for API calls

### Backend
- Node.js + Express
- MongoDB (via Mongoose)
- CORS enabled
- Environment variables (dotenv)

## 🚦 Getting Started

### Prerequisites
- Node.js >= 14.x
- MongoDB connection string (or use localStorage-only mode)
- npm or yarn

### Quick Start

1. **Clone & Install Dependencies**
   ```bash
   # Clone the repo
   git clone <your-repo-url>
   cd CipherStudio

   # Install frontend dependencies
   cd frontend
   npm install

   # Install backend dependencies
   cd ../backend
   npm install
   ```

2. **Configure Environment**

   Backend (`/backend/.env`):
   ```env
   MONGO_URI=your_mongodb_connection_string
   PORT=4000
   CORS_ORIGIN=http://localhost:5173
   ```

   Frontend (`/frontend/.env`):
   ```env
   VITE_API_URL=http://localhost:4000
   ```

3. **Start Development Servers**

   Terminal 1 (Backend):
   ```bash
   cd backend
   npm run dev
   ```

   Terminal 2 (Frontend):
   ```bash
   cd frontend
   npm run dev
   ```

   The app will be available at:
   - Frontend: http://localhost:5173
   - Backend: http://localhost:4000

## 📁 Project Structure

```
CipherStudio/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx         # App header with save/theme controls
│   │   │   ├── FileExplorer.jsx   # File tree sidebar
│   │   │   ├── CodeEditor.jsx     # Sandpack code editor
│   │   │   └── PreviewPane.jsx    # Live preview
│   │   ├── pages/
│   │   │   └── EditorPage.jsx     # Main IDE layout
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env
│   └── vite.config.js
│
├── backend/
│   ├── routes/
│   │   └── projectRoutes.js       # API routes
│   ├── controllers/
│   │   └── projectController.js    # Route handlers
│   ├── models/
│   │   └── Project.js             # MongoDB schema
│   ├── index.js                   # Express setup
│   └── .env
```

## 🚢 Deployment

### Frontend (Vercel)
1. Push to GitHub
2. Import to Vercel
3. Set environment variables:
   - `VITE_API_URL`: Your production backend URL

### Backend (Render)
1. Create a new Web Service
2. Use the included `render.yaml` or configure manually:
   - Build Command: `npm install`
   - Start Command: `npm start`
3. Set environment variables:
   - `MONGO_URI`: Production MongoDB URI
   - `CORS_ORIGIN`: Your frontend URL (e.g., https://your-app.vercel.app)

## 💡 Development Notes

- **Local Storage**: Projects are saved to localStorage even if MongoDB isn't configured
- **CORS**: Backend accepts all origins in development, configure `CORS_ORIGIN` in production
- **Hot Reload**: Vite provides fast refresh for React components
- **Error Handling**: Backend gracefully handles MongoDB connection issues

## 🔑 Environment Variables

### Backend (.env)
```env
MONGODB_URI=mongodb+srv://...   # MongoDB connection string
MONGO_URI=${MONGODB_URI}       # Alias for MONGODB_URI
PORT=4000                      # Server port (default: 4000)
CORS_ORIGIN=*                  # Allowed origins for CORS
```

### Frontend (.env)
```env
VITE_API_URL=http://localhost:4000  # Backend API URL
```

## 📝 API Endpoints

- `GET /api/projects/load/:id` - Load a project by ID
- `POST /api/projects/save` - Save/update a project
- `GET /` - Health check endpoint

## 🤝 Contributing

1. Fork the repo
2. Create a feature branch
3. Commit changes
4. Push to the branch
5. Open a Pull Request

## 📄 License

This project is MIT licensed.

---

Made with ❤️ using React, Node.js, and MongoDB
