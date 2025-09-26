# Express Authentication & Todo API

A complete authentication system with JWT tokens and todo management built with Express.js, MongoDB, and bcryptjs.

## 🚀 Features

- **User Authentication**
  - User signup with password hashing
  - User signin with JWT token generation
  - Protected routes with JWT middleware
  - Password encryption using bcryptjs

- **Todo Management**
  - Create todos (authenticated users only)
  - Get todos for logged-in user
  - User-specific todo isolation

- **Security**
  - JWT-based authentication
  - Password hashing with bcrypt
  - Protected API endpoints
  - MongoDB integration

## 🛠️ Technologies Used

- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JSON Web Tokens (JWT)
- **Password Security**: bcryptjs
- **API Testing**: Postman

## 📋 Prerequisites

Before running this project, make sure you have:

- Node.js (v14 or higher)
- MongoDB (running locally or MongoDB Atlas)
- npm or yarn package manager

## ⚙️ Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd express_practice
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start MongoDB**
   ```bash
   mongod
   ```

4. **Run the application**
   ```bash
   node index.js
   ```

5. **Server will start on**
   ```
   http://localhost:3000
   ```

## 📦 Dependencies

```json
{
  "express": "^4.18.2",
  "mongoose": "^7.5.0",
  "jsonwebtoken": "^9.0.2",
  "bcryptjs": "^2.4.3"
}
```

## 🗂️ Project Structure

```
express_practice/
│
├── index.js          # Main application file
├── db.js             # Database models (User & Todo)
├── middleware/       
│   └── auth.js       # JWT authentication middleware
├── package.json      # Dependencies and scripts
└── README.md         # Project documentation
```

## 🔗 API Endpoints

### Authentication Routes

#### POST `/signup`
Register a new user

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "yourpassword"
}
```

**Response:**
```json
{
  "message": "You are signed up"
}
```

#### POST `/signin`
Login user and get JWT token

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "yourpassword"
}
```

**Response:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### Protected Routes (Require JWT Token)

#### GET `/profile`
Get user profile information

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Response:**
```json
{
  "message": "hello user with id 60f7b3b3b3f3f3f3f3f3f3f3"
}
```

#### POST `/todo`
Create a new todo

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Request Body:**
```json
{
  "title": "Learn Express Auth",
  "done": false
}
```

**Response:**
```json
{
  "message": "Todo created",
  "todo": {
    "_id": "60f7b3b3b3f3f3f3f3f3f3f3",
    "userId": "60f7b3b3b3f3f3f3f3f3f3f3",
    "title": "Learn Express Auth",
    "done": false,
    "__v": 0
  }
}
```

#### GET `/todo`
Get all todos for the authenticated user

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Response:**
```json
{
  "todos": [
    {
      "_id": "60f7b3b3b3f3f3f3f3f3f3f3",
      "userId": "60f7b3b3b3f3f3f3f3f3f3f3",
      "title": "Learn Express Auth",
      "done": false,
      "__v": 0
    }
  ]
}
```

## 🔒 Authentication Flow

1. **Sign Up**: User creates account with hashed password
2. **Sign In**: User provides credentials and receives JWT token
3. **Access Protected Routes**: Include JWT token in Authorization header
4. **Token Verification**: Middleware validates token and extracts user info

## 🧪 Testing with Postman

### 1. Sign Up
- **Method**: POST
- **URL**: `http://localhost:3000/signup`
- **Body**: JSON with name, email, password

### 2. Sign In
- **Method**: POST
- **URL**: `http://localhost:3000/signin`
- **Body**: JSON with email, password

### 3. Create Todo
- **Method**: POST
- **URL**: `http://localhost:3000/todo`
- **Headers**: `Authorization: Bearer <token>`
- **Body**: JSON with title, done

### 4. Get Todos
- **Method**: GET
- **URL**: `http://localhost:3000/todo`
- **Headers**: `Authorization: Bearer <token>`

## 🗄️ Database Schema

### User Schema
```javascript
{
  name: String,
  email: { type: String, unique: true },
  password: String (hashed)
}
```

### Todo Schema
```javascript
{
  userId: ObjectId,
  title: String,
  done: Boolean
}
```

## 🔐 Security Features

- **Password Hashing**: All passwords are hashed using bcryptjs
- **JWT Authentication**: Secure token-based authentication
- **Protected Routes**: Middleware ensures only authenticated users access resources
- **User Isolation**: Users can only access their own todos

## 🚨 Error Handling

The API handles various error scenarios:

- **401 Unauthorized**: Missing or invalid JWT token
- **400 Bad Request**: Missing required fields
- **500 Internal Server Error**: Database or server errors
- **Duplicate Email**: Handled during signup

## 🔧 Environment Variables

You can set the following environment variable:

```bash
JWT_SECRET=your_secret_key_here
```

Default JWT secret: `"my_name_is_aniket_yadav"`

## 📚 Learning Concepts Covered

- **Express.js Middleware**: Custom authentication middleware
- **MongoDB Integration**: Using Mongoose ODM
- **JWT Authentication**: Token-based authentication system
- **Password Security**: Hashing and comparing passwords
- **RESTful API Design**: CRUD operations with proper HTTP methods
- **Error Handling**: Comprehensive error responses

## 🤝 Contributing

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License.

## 👨‍💻 Author

**Aniket Yadav**
- GitHub: [@your-github-username](https://github.com/your-github-username)

## 🙏 Acknowledgments

- Express.js documentation
- MongoDB documentation
- JWT.io for JWT understanding
- bcryptjs for password hashing

---

⭐ **If you found this project helpful, please give it a star!**