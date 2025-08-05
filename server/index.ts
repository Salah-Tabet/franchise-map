import express from "express";
import cors from "cors";

export function createServer() {
  const app = express();

  app.use(cors());
  app.use(express.json());

  // Demo routes
  app.get("/api/ping", (req, res) => {
    res.json({ message: "pong" });
  });

  app.get("/api/demo", (req, res) => {
    res.json({
      message: "Hello from demo endpoint!",
      timestamp: new Date().toISOString(),
    });
  });

  return app;
}
