import express from "express";
import cors from "cors";
import { analyzeTerritory, getRecentAnalyses, getAnalysisStats } from "./services/territoryService";

export function createServer() {
  const app = express();

  app.use(cors());
  app.use(express.json());

  // Health check routes
  app.get("/api/ping", (req, res) => {
    res.json({ message: "pong" });
  });

  app.get("/api/demo", (req, res) => {
    res.json({
      message: "Hello from FranchiseMap API!",
      timestamp: new Date().toISOString(),
    });
  });

  // Territory analysis routes
  app.post("/api/territory/analyze", async (req, res) => {
    try {
      const { location, userId } = req.body;
      
      if (!location) {
        return res.status(400).json({ error: "Location is required" });
      }

      const analysis = await analyzeTerritory({ location, userId });
      res.json(analysis);
    } catch (error) {
      console.error("Territory analysis error:", error);
      res.status(500).json({ error: "Failed to analyze territory" });
    }
  });

  app.get("/api/territory/recent", async (req, res) => {
    try {
      const limit = parseInt(req.query.limit as string) || 10;
      const analyses = await getRecentAnalyses(limit);
      res.json(analyses);
    } catch (error) {
      console.error("Get recent analyses error:", error);
      res.status(500).json({ error: "Failed to fetch recent analyses" });
    }
  });

  app.get("/api/dashboard/stats", async (req, res) => {
    try {
      const stats = await getAnalysisStats();
      res.json(stats);
    } catch (error) {
      console.error("Get dashboard stats error:", error);
      res.status(500).json({ error: "Failed to fetch dashboard stats" });
    }
  });

  // Mock routes for development
  app.get("/api/territories/mock", (req, res) => {
    const mockTerritories = [
      { name: "Austin, TX", score: 92, population: 965872, status: "excellent" },
      { name: "Denver, CO", score: 88, population: 715522, status: "excellent" },
      { name: "Seattle, WA", score: 85, population: 753675, status: "good" },
      { name: "Miami, FL", score: 78, population: 467963, status: "good" },
      { name: "Nashville, TN", score: 82, population: 689447, status: "good" }
    ];
    res.json(mockTerritories);
  });

  return app;
}
