import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

const VENTRA_API_URL = process.env.VENTRA_API_URL || "https://www.ventrapos.com";
const VENTRA_PLATFORM_KEY = process.env.VENTRA_PLATFORM_KEY;

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Platform Proxy Route
  // Forwards /api/platform/* to VentraPOS with the Platform Key
  app.all("/api/platform/*", async (req, res) => {
    try {
      if (!VENTRA_PLATFORM_KEY) {
        return res.status(500).json({ error: "VENTRA_PLATFORM_KEY not configured on server" });
      }

      const targetPath = req.path;
      const response = await axios({
        method: req.method,
        url: `${VENTRA_API_URL}${targetPath}`,
        headers: {
          ...req.headers,
          host: new URL(VENTRA_API_URL).host,
          "X-Ventra-Platform-Key": VENTRA_PLATFORM_KEY,
        },
        data: req.body,
        params: req.query,
      });

      res.status(response.status).json(response.data);
    } catch (error: any) {
      console.error("Platform Proxy Error:", error.response?.data || error.message);
      res.status(error.response?.status || 500).json(error.response?.data || { error: error.message });
    }
  });

  // Auth Login Proxy
  app.post("/api/auth/login", async (req, res) => {
    try {
      const response = await axios.post(`${VENTRA_API_URL}/api/auth/login`, req.body);
      res.status(response.status).json(response.data);
    } catch (error: any) {
      res.status(error.response?.status || 500).json(error.response?.data || { error: error.message });
    }
  });

  // Vite integration
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
