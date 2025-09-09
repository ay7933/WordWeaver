import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";

export async function registerRoutes(app: Express): Promise<Server> {
  // Game stats API endpoints
  app.get("/api/stats/benchmark", async (req, res) => {
    try {
      const benchmark = await storage.getBenchmarkScore();
      res.json({ benchmarkScore: benchmark });
    } catch (error) {
      console.error("Error getting benchmark score:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  app.post("/api/stats/game-result", async (req, res) => {
    try {
      const { score, wordsFound, timeLeft } = req.body;
      
      if (typeof score !== 'number' || typeof wordsFound !== 'number' || typeof timeLeft !== 'number') {
        return res.status(400).json({ error: "Invalid game result data" });
      }

      await storage.recordGameResult({ score, wordsFound, timeLeft });
      const newBenchmark = await storage.getBenchmarkScore();
      
      res.json({ success: true, benchmarkScore: newBenchmark });
    } catch (error) {
      console.error("Error recording game result:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  app.get("/api/stats/leaderboard", async (req, res) => {
    try {
      const limit = parseInt(req.query.limit as string) || 10;
      const leaderboard = await storage.getTopScores(limit);
      res.json({ leaderboard });
    } catch (error) {
      console.error("Error getting leaderboard:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
