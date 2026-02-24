import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { playerRouter } from "./playerRouter/playerRoutes.js";

const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, "../../public")));

// Routes
app.use("/api/players", playerRouter);

export default app;
