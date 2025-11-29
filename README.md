# MERN Stack Assignment

A full-stack web application built with MongoDB, Express, React, and Node.js. This application provides user authentication and CRUD operations for items with a modern, polished user interface.

## 📋 Project Overview

This is a production-ready MERN stack application that demonstrates:

- User authentication with JWT tokens
- Protected routes and authorization
- CRUD operations for items
- Modern UI with toast notifications
- Responsive design
- Real-time feedback with loading indicators

## 📁 Folder Structure

```
fullstack-assignment/
├── backend/                    # Node.js/Express backend
│   ├── config/                 # Configuration files
│   │   └── database.js         # MongoDB connection config
│   ├── controllers/            # Route controllers
│   │   ├── authController.js   # Authentication logic
│   │   └── itemController.js   # Item CRUD operations
│   ├── middleware/             # Custom middleware
│   │   └── auth.js             # JWT authentication middleware
│   ├── models/                 # MongoDB models
│   │   ├── User.js             # User schema
│   │   └── Item.js              # Item schema
│   ├── routes/                 # API routes
│   │   ├── authRoutes.js       # Auth endpoints
│   │   └── itemRoutes.js        # Item endpoints
│   ├── .env                    # Environment variables
│   ├── .gitignore              # Git ignore rules
│   ├── package.json            # Backend dependencies
│   └── server.js               # Express server entry point
│
└── frontend/                   # React frontend
    ├── public/                  # Public assets
    │   └── index.html          # HTML template
    ├── src/
    │   ├── components/          # React components
    │   │   ├── Navbar.js       # Navigation bar
    │   │   └── ProtectedRoute.js # Route protection
    │   ├── context/             # React Context
    │   │   ├── AuthContext.js  # Authentication context
    │   │   └── useAuth.js      # Auth hook
    │   ├── pages/               # Page components
    │   │   ├── Home.js         # Home page (items list)
    │   │   ├── Login.js        # Login page
    │   │   ├── Register.js     # Registration page
    │   │   └── CreateItem.js   # Create item form
    │   ├── services/            # API services
    │   │   └── api.js          # Axios configuration
    │   ├── App.js              # Main App component
    │   ├── App.css             # App styles
    │   ├── index.js            # React entry point
    │   └── index.css           # Global styles
    ├── .env                    # Frontend environment variables
    ├── .gitignore              # Git ignore rules
    ├── package.json            # Frontend dependencies
    └── README.md               # Frontend documentation
```

## 🛠 Tech Stack Used

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **JWT (jsonwebtoken)** - Authentication tokens
- **bcryptjs** - Password hashing
- **dotenv** - Environment variables
- **cors** - Cross-origin resource sharing

### Frontend
- **React** - UI library
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **react-toastify** - Toast notifications
- **date-fns** - Date formatting utilities

## 🚀 How to Run Backend

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create `.env` file:**
   ```env
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/assignment
   JWT_SECRET=mysupersecretkey
   NODE_ENV=development
   ```

4. **Make sure MongoDB is running:**
   - Install MongoDB if not already installed
   - Start MongoDB service
   - Default connection: `mongodb://localhost:27017`

5. **Start the development server:**
   ```bash
   npm run dev
   ```

   The backend will run on `http://localhost:5000`

## 🎨 How to Run Frontend

1. **Navigate to frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create `.env` file (optional):**
   ```env
   REACT_APP_API_URL=http://localhost:5000/api
   ```

4. **Start the development server:**
   ```bash
   npm start
   ```

   The frontend will run on `http://localhost:3000`

## ✨ Features

### Authentication
- ✅ User registration with validation
- ✅ User login with JWT tokens
- ✅ Secure password hashing with bcrypt
- ✅ Token-based authentication
- ✅ Protected routes
- ✅ Auto-logout on token expiration
- ✅ Session persistence with localStorage

### Items Management
- ✅ View all items (public)
- ✅ View single item details
- ✅ Create new items (authenticated users only)
- ✅ Update items (owner only)
- ✅ Delete items (owner only)
- ✅ Real-time timestamps with human-readable format
- ✅ User attribution for each item

### User Experience
- ✅ Toast notifications for all actions
- ✅ Loading indicators throughout the app
- ✅ Responsive design
- ✅ Clean and modern UI
- ✅ Error handling and validation
- ✅ Smooth transitions and hover effects

### Security
- ✅ JWT token authentication
- ✅ Password hashing
- ✅ Protected API endpoints
- ✅ Authorization checks (users can only modify their own items)
- ✅ CORS configuration
- ✅ Input validation

## 📸 Screenshots

<!-- Add screenshots here -->
- Login Page
- Registration Page
- Home Page (Items List)
- Create Item Form
- Item Cards with Timestamps

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)

### Items
- `GET /api/items` - Get all items (public)
- `GET /api/items/:id` - Get single item (public)
- `POST /api/items` - Create item (protected)
- `PUT /api/items/:id` - Update item (protected, owner only)
- `DELETE /api/items/:id` - Delete item (protected, owner only)

## 🔐 Environment Variables

### Backend (.env)
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/assignment
JWT_SECRET=your_super_secret_jwt_key_here
NODE_ENV=development
```

### Frontend (.env)
```
REACT_APP_API_URL=http://localhost:5000/api
```

## 📝 Development Notes

- Backend runs on port **5000**
- Frontend runs on port **3000**
- MongoDB database name: **assignment**
- JWT tokens expire after **30 days**
- Passwords must be at least **6 characters**

## 🎯 Future Enhancements

- [ ] Edit item functionality
- [ ] Delete item with confirmation
- [ ] Search and filter items
- [ ] Pagination for items list
- [ ] User profile page
- [ ] Image upload for items
- [ ] Categories/tags for items

## 📄 License

This project is created for educational purposes.

## 👤 Author

MERN Stack Assignment - Full Stack Development (Som Kumar Pawar)

---

**Note:** Make sure MongoDB is running before starting the backend server.
