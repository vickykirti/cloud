import express from "express";
import { MongoClient } from "mongodb";

const app = express();

const mongoUrl = process.env.MONGO_URL || `mongodb://localhost:27017`;

const client = new MongoClient(mongoUrl);

async function start() {
    try {
        await client.connect();
        console.log("Connected to MongoDB");

        app.use(express.static("public"));

        app.get("/api", async (req, res) => {
            const db = client.db("demo");
            const collection = db.collection("messages");

            res.json({
                message: "Hello from Node.js!",
                documents: await collection.countDocuments()
            });
        });

        app.listen(3000, () => {
            console.log("Server running on port 3000");
        });
    } catch (err) {
        console.error("Startup failed:");
        console.error(err);
        process.exit(1);
    }
}

start();
