import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import cookieParser from "cookie-parser";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { getDb } from "./server/db";

const JWT_SECRET = process.env.JWT_SECRET || "fallback_secret_key_for_dev";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());
  app.use(cookieParser());

  // Wait for DB to be ready
  const db = await getDb();

  // Authentication Middleware
  const authenticateToken = (req: any, res: any, next: any) => {
    const token = req.cookies.token;
    if (!token) return res.status(401).json({ error: "Access denied" });
    try {
      const verified = jwt.verify(token, JWT_SECRET);
      req.user = verified;
      next();
    } catch (err) {
      res.status(403).json({ error: "Invalid token" });
    }
  };

  // API Routes
  app.post("/api/auth/register", async (req, res) => {
    try {
      const { name, username, email, mobile, password } = req.body;
      
      // Basic validation
      if (!name || !username || !email || !password) {
        return res.status(400).json({ error: "Missing required fields" });
      }

      // Check existing user
      const existing = await db.get("SELECT * FROM users WHERE email = ? OR username = ?", [email, username]);
      if (existing) {
        return res.status(400).json({ error: "User already exists with this email or username" });
      }

      // Hash password
      const hashedPassword = await bcrypt.hash(password, 10);
      
      await db.run(
        "INSERT INTO users (name, username, email, mobile, password, role) VALUES (?, ?, ?, ?, ?, ?)",
        [name, username, email, mobile, hashedPassword, 'user']
      );

      res.status(201).json({ message: "Registration successful" });
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.post("/api/auth/login", async (req, res) => {
    try {
      const { usernameOrEmail, password, role } = req.body;
      
      if (!usernameOrEmail || !password) {
        return res.status(400).json({ error: "Username/Email and Password are required" });
      }

      const query = "SELECT * FROM users WHERE (username = ? OR email = ?) AND role = ?";
      const user = await db.get(query, [usernameOrEmail, usernameOrEmail, role]);

      if (!user) {
        return res.status(400).json({ error: "Invalid credentials or role mismatch" });
      }

      const validPassword = await bcrypt.compare(password, user.password);
      if (!validPassword) {
        return res.status(400).json({ error: "Invalid credentials" });
      }

      // Generate token
      const token = jwt.sign({ id: user.id, username: user.username, role: user.role }, JWT_SECRET, {
        expiresIn: "12h"
      });

      // Set cookie
      res.cookie("token", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        maxAge: 12 * 60 * 60 * 1000 // 12 hours
      });

      res.json({ message: "Login successful", user: { id: user.id, name: user.name, username: user.username, email: user.email, role: user.role } });
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.post("/api/auth/logout", (req, res) => {
    res.clearCookie("token");
    res.json({ message: "Logged out successfully" });
  });

  app.get("/api/auth/me", authenticateToken, async (req: any, res: any) => {
    try {
      const user = await db.get("SELECT id, name, username, email, mobile, role, created_at FROM users WHERE id = ?", [req.user.id]);
      if (!user) return res.status(404).json({ error: "User not found" });
      res.json(user);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  // Protected Routes Example
  app.get("/api/dashboard/stats", authenticateToken, (req: any, res) => {
    if (req.user.role === 'admin') {
      res.json({ data: "Admin Analytics Data" });
    } else {
      res.json({ data: "User Dashboard Data" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
