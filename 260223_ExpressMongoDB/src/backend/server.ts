import app from "./app.js";
import { connectDB, initDB } from "./services/db.service.js";

const PORT = 3000;

async function startServer() {
    try {
        await connectDB();
        await initDB();
        console.log("Datenbank verbunden und initialisiert!");
    } catch (err) {
        console.warn("MongoDB nicht verfügbar – Server startet trotzdem.", err);
    }

    app.listen(PORT, () => {
        console.log(`Server läuft auf http://localhost:${PORT}`);
    });
}

startServer();
