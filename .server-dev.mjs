// server.ts
import http from "http";
import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import axios from "axios";
import dotenv from "dotenv";
dotenv.config();
var VENTRA_API_URL = process.env.VENTRA_API_URL || "https://www.ventrapos.com";
var VENTRA_PLATFORM_KEY = process.env.VENTRA_PLATFORM_KEY;
var UPSTREAM_TIMEOUT_MS = Number(process.env.VENTRA_PROXY_TIMEOUT_MS) || 6e4;
async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3e3;
  app.use(express.json());
  app.use("/api/platform", async (req, res) => {
    try {
      if (!VENTRA_PLATFORM_KEY) {
        return res.status(500).json({ error: "VENTRA_PLATFORM_KEY not configured on server" });
      }
      const pathname = req.originalUrl.split("?")[0];
      const hasBody = req.body && typeof req.body === "object" && Object.keys(req.body).length > 0;
      const response = await axios({
        method: req.method,
        url: `${VENTRA_API_URL}${pathname}`,
        timeout: UPSTREAM_TIMEOUT_MS,
        headers: {
          ...req.headers,
          host: new URL(VENTRA_API_URL).host,
          "X-Ventra-Platform-Key": VENTRA_PLATFORM_KEY
        },
        data: hasBody ? req.body : void 0,
        params: req.query
      });
      res.status(response.status).json(response.data);
    } catch (error) {
      if (error.code === "ECONNABORTED") {
        return res.status(504).json({ error: "Upstream VentraPOS request timed out", pathname: req.originalUrl.split("?")[0] });
      }
      console.error("Platform Proxy Error:", error.response?.data || error.message);
      res.status(error.response?.status || 500).json(error.response?.data || { error: error.message });
    }
  });
  app.use("/api/superadmin/auth", async (req, res) => {
    try {
      const pathname = req.originalUrl.split("?")[0];
      const hasBody = req.body && typeof req.body === "object" && Object.keys(req.body).length > 0;
      const response = await axios({
        method: req.method,
        url: `${VENTRA_API_URL}${pathname}`,
        timeout: UPSTREAM_TIMEOUT_MS,
        headers: {
          ...req.headers,
          host: new URL(VENTRA_API_URL).host
        },
        data: hasBody ? req.body : void 0,
        params: req.query
      });
      res.status(response.status).json(response.data);
    } catch (error) {
      if (error.code === "ECONNABORTED") {
        return res.status(504).json({ error: "Upstream VentraPOS request timed out", pathname: req.originalUrl.split("?")[0] });
      }
      console.error("Superadmin auth proxy error:", error.response?.data || error.message);
      res.status(error.response?.status || 500).json(error.response?.data || { error: error.message });
    }
  });
  const listen = (server) => {
    server.on("error", (err) => {
      if (err.code === "EADDRINUSE") {
        console.error(
          `Port ${PORT} is already in use (another dev server?). Close it or run with PORT=3001`
        );
        process.exit(1);
      }
      throw err;
    });
    server.listen(PORT, "0.0.0.0", () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  };
  if (process.env.NODE_ENV !== "production") {
    const httpServer = http.createServer(app);
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: process.env.DISABLE_HMR === "true" ? false : { server: httpServer }
      },
      appType: "spa"
    });
    app.use(vite.middlewares);
    listen(httpServer);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
    listen(http.createServer(app));
  }
}
startServer();
