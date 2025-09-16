import type { Express, Request, Response } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";

// Extend the session interface
declare module 'express-session' {
  interface SessionData {
    userId?: string;
    email?: string;
    isAuthenticated?: boolean;
  }
}

export async function registerRoutes(app: Express): Promise<Server> {
  // Authentication middleware
  const requireAuth = (req: Request, res: Response, next: any) => {
    if (req.session?.isAuthenticated) {
      next();
    } else {
      res.status(401).json({ message: "Authentication required" });
    }
  };

  // Login endpoint
  app.post("/api/auth/login", (req: Request, res: Response) => {
    const { email, password } = req.body;
    
    // Mock authentication - accepts any email/password combination
    if (email && password) {
      req.session.userId = "mock-user-id";
      req.session.email = email;
      req.session.isAuthenticated = true;
      
      res.json({ 
        success: true, 
        user: { 
          id: "mock-user-id", 
          email: email,
          name: "Demo User"
        } 
      });
    } else {
      res.status(400).json({ message: "Email and password are required" });
    }
  });

  // Logout endpoint
  app.post("/api/auth/logout", (req: Request, res: Response) => {
    req.session.destroy((err) => {
      if (err) {
        res.status(500).json({ message: "Could not log out" });
      } else {
        res.json({ success: true });
      }
    });
  });

  // Check authentication status
  app.get("/api/auth/me", (req: Request, res: Response) => {
    if (req.session?.isAuthenticated) {
      res.json({
        isAuthenticated: true,
        user: {
          id: req.session.userId,
          email: req.session.email,
          name: "Demo User"
        }
      });
    } else {
      res.status(401).json({ isAuthenticated: false });
    }
  });

  // Protected dashboard data endpoint (example)
  app.get("/api/dashboard", requireAuth, (req: Request, res: Response) => {
    res.json({ 
      message: "Dashboard data",
      user: req.session.email
    });
  });

  const httpServer = createServer(app);

  return httpServer;
}
