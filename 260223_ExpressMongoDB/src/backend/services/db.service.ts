import mongoose from "mongoose";
import { Player } from "../model/player.model.db.js";

const MONGO_URI = "mongodb://localhost:27017/playersDB";

const initialPlayers = [
    {
        name: "Erling Haaland",
        position: "Sturm",
        team: "Manchester City",
        goals: 36,
        age: 25
    },
    {
        name: "Jude Bellingham",
        position: "Mittelfeld",
        team: "Real Madrid",
        goals: 23,
        age: 22
    },
    {
        name: "Florian Wirtz",
        position: "Mittelfeld",
        team: "Bayer Leverkusen",
        goals: 18,
        age: 22
    },
    {
        name: "Lamine Yamal",
        position: "Flügel",
        team: "FC Barcelona",
        goals: 12,
        age: 18
    },
    {
        name: "Bukayo Saka",
        position: "Flügel",
        team: "Arsenal",
        goals: 15,
        age: 24
    }
];

export async function connectDB(): Promise<void> {
    await mongoose.connect(MONGO_URI);
    console.log(`MongoDB verbunden: ${MONGO_URI}`);
}

export async function initDB(): Promise<void> {
    const count = await Player.countDocuments();
    if (count === 0) {
        await Player.insertMany(initialPlayers);
        console.log("Datenbank mit Initialdaten befüllt!");
    } else {
        console.log(`Datenbank enthält bereits ${count} Spieler.`);
    }
}

