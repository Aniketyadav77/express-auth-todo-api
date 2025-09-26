const mongoose = require("mongoose");
mongoose.connect("mongodb://127.0.0.1:27017/express_auth")
.then(() => console.log("MongoDB connected"))
.catch(err => console.error("MongoDB connection error:", err));

const express = require("express");
const { UserModel, TodoModel } = require("./db");
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const JWT_SECRET = process.env.JWT_SECRET || "my_name_is_aniket_yadav";
const app = express();
app.use(express.json());

// Auth middleware
function authenticate(req, res, next) {
    const authHeader = req.headers.authorization;
    if (!authHeader) return res.status(401).json({ message: "Missing token" });
    const token = authHeader.split(' ')[1];
    jwt.verify(token, JWT_SECRET, (err, decoded) => {
        if (err) return res.status(401).json({ message: "Invalid token" });
        req.user = decoded;
        next();
    });
}

// Signup route with password hashing
app.post("/signup", async function(req, res) {
    const { email, password, name, role } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    await UserModel.create({
        email,
        password: hashedPassword,
        name,
        role: role || "user"
    });
    res.json({ message: "You are signed up" });
});

// Signin route with password verification
app.post("/signin", async function(req, res) {
    try {
        const { email, password } = req.body;
        if (!email || !password)
            return res.status(400).json({ message: 'email and password required' });

        const user = await UserModel.findOne({ email });
        if (!user) {
            return res.status(401).json({ message: 'Invalid email or password' });
        }

        const valid = await bcrypt.compare(password, user.password);
        if (!valid) {
            return res.status(401).json({ message: 'Invalid email or password' });
        }

        const payload = { id: user._id.toString(), role: user.role };
        const token = jwt.sign(payload, JWT_SECRET, { expiresIn: '1h' });
        return res.json({ token });
    } catch (err) {
        console.error("Signin error", err);
        return res.status(500).json({ message: 'server error' });
    }
});

// POST /todo endpoint with auth
app.post("/todo", authenticate, async (req, res) => {
    try {
        const { title, done } = req.body;
        if (!title) {
            return res.status(400).json({ message: "Title is required" });
        }
        const todo = await TodoModel.create({
            userId: req.user.id,
            title,
            done: !!done
        });
        res.status(201).json({ message: "Todo created", todo });
    } catch (err) {
        console.error("create todo error:", err);
        res.status(500).json({ message: "server error" });
    }
});

app.get("/todo", authenticate, async (req, res)=>{
    try {
        const todos = await TodoModel.find({userId: req.user.id});
        res.json({todos});
    } catch (err){
        console.error("get todo error", err);
        res.status(500).json({message: "server errror"});
    }
});

// Profile route
app.get("/profile", authenticate, (req, res) => {
    res.json({ message: `hello user with id ${req.user.id}` });
});

app.listen(3000, () => console.log("server running on port 3000"));












