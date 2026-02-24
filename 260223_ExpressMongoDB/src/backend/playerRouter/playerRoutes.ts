import { Router, Request, Response } from "express";
import { Player } from "../model/player.model.db.js";

export const playerRouter = Router();

// GET / – alle Spieler aus der Datenbank laden
playerRouter.get("/", async (req: Request, res: Response) => {
    try {
        const players = await Player.find();
        res.json(players);
    } catch (err) {
        console.error("Fehler beim Laden der Spieler:", err);
        // Fallback: Mockdaten zurückgeben
        const mockdata = await import("../mockdata/mockdata.json", { assert: { type: "json" } });
        res.json(mockdata.default);
    }
});

