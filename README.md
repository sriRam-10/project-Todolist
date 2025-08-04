📝 Full Stack Todo List Application
A full-featured Todo List web application with user authentication, task management, and persistent storage using React, Node.js, Express, and MongoDB Atlas.

🚀 Features
User Registration & Login (JWT Authentication)

Create, Read, Update, Delete (CRUD) todo lists

Mark tasks as completed with checkbox

Edit todo list title & items

Show creation date for each list

Responsive UI for better user experience

Protected Routes — only logged-in users can access their todos

Cloud Database with MongoDB Atlas

🛠 Tech Stack
Frontend
React.js

Axios

React Router DOM

Backend
Node.js

Express.js

MongoDB Atlas

Mongoose

JSON Web Token (JWT)

bcrypt.js

📂 Folder Structure

project-todo/
│
├── backend/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── server.js
│   ├── package.json
│   └── ...
│
├── frontend/
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── ...
│
└── README.md
⚙️ Installation & Setup
1️⃣ Clone the repository


git clone https://github.com/YOUR_USERNAME/project-Todolist.git
cd project-Todolist
2️⃣ Setup Backend

cd backend
npm install
Create .env file in backend/ with:

PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_jwt_secret
Start backend:

npm run dev

3️⃣ Setup Frontend
cd ../frontend
npm install
Update src/api.js to match backend URL (e.g., http://localhost:5000/api during local dev).

Start frontend:
npm start

🔑 API Endpoints
Auth
POST /api/auth/register → Register new user

POST /api/auth/login → Login and get token

Todos
GET /api/todos → Get all todos for user

POST /api/todos → Create new todo list

PUT /api/todos/:id → Update todo list

DELETE /api/todos/:id → Delete todo list

PUT /api/todos/:todoId/item/:itemIndex/toggle → Toggle item completion

👤 Author
Sriram S
📧 sriramshanmugam10@gmail.com


