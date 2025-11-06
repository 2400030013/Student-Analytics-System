import { RequestHandler } from "express";
import { LoginRequest, LoginResponse } from "@shared/auth";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key'; // In production, always use environment variable

// Mock user database - In production, use a real database
const users = [
  {
    id: "t1",
    username: "test",
    password: "1234", // In production, use hashed passwords
    role: "teacher",
    name: "Test Teacher"
  },
  {
    id: "s1",
    username: "test",
    password: "1234",
    role: "student",
    name: "Test Student"
  }
];

export const handleLogin: RequestHandler = (req, res) => {
  const { username, password, role } = req.body as LoginRequest;
  
  const user = users.find(u => 
    u.username === username && 
    u.password === password && 
    u.role === role
  );

  if (!user) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  // Generate JWT token
  const token = jwt.sign(
    { id: user.id, role: user.role },
    JWT_SECRET,
    { expiresIn: '24h' }
  );

  const response: LoginResponse = {
    token,
    user: {
      id: user.id,
      username: user.username,
      role: user.role as 'student' | 'teacher',
      name: user.name
    }
  };

  res.json(response);
};