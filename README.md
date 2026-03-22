# To-Do List Fullstack App

A complete RESTful To-Do List API built with Node.js, Express, and MongoDB (Mongoose). Supports full CRUD operations with validation and error handling.

## 🚀 Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Setup MongoDB:**
   - **Local:** Start MongoDB service (`mongod`), update `.env` if needed
   - **Atlas:** Create free cluster, get connection string, replace in `.env`
   
   Edit `.env`:
   ```
   MONGO_URI=your_mongodb_connection_string
   PORT=5000
   ```

3. **Run the server:**
   ```bash
   npm run dev  # Development with nodemon (auto-restart)
   ```

4. **Open App:**
   ```
   http://localhost:5000
   ```

**Features:**
- ✨ Modern responsive UI
- ➕ Add tasks (title required)
- 📝 Edit inline
- ✅ Toggle complete (prevents duplicates)
- 🗑️ Delete
- 🎨 Beautiful CSS animations/gradients

## 📋 Features

✅ Create tasks (title required, min 3 chars)  
✅ View all tasks  
✅ Mark as complete (can't complete already completed tasks)  
✅ Edit task details  
✅ Delete tasks  
✅ MongoDB persistence  
✅ Input validation  
✅ Graceful error handling  
✅ CORS enabled  

## 🏗️ Code Structure (MVC Pattern)

```
.
├── app.js              # Express server, DB connect, middleware, routes
├── models/
│   └── Task.js         # Mongoose schema + validation
├── routes/
│   └── tasks.js        # REST API endpoints (CRUD)
├── package.json        # Dependencies
├── .env               # Environment variables
└── README.md          # This file
```

## 🔑 Key Decisions

- **RESTful API**: Standard endpoints, JSON responses
- **Mongoose**: Schema validation, easy MongoDB ORM
- **Express middleware**: CORS, JSON parsing, custom error handler
- **Async/await**: Clean error propagation with try/catch
- **Validation**: Schema-level + custom route validation
- **Toggle logic**: Prevents re-completing tasks
- **Port 5000**: Common for APIs
- **Nodemon**: Hot reload for development

## 🧪 Example Responses

**Success (Create):**
```json
{
  "success": true,
  "data": {
    "_id": "...",
    "title": "Buy groceries",
    "description": "Milk, bread, eggs",
    "completed": false,
    "createdAt": "..."
  }
}
```

**Error (Empty title):**
```json
{
  "success": false,
  "message": "Task title is required and cannot be empty"
}
```

**Postman Collection:** Create new collection and import endpoints above!

## 🚀 Next Steps

- Add authentication (JWT)
- Pagination for tasks
- Categories/tags
- React/Vue frontend
- File upload for task attachments
