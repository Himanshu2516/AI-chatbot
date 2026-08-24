import "dotenv/config";
import express from "express";
import cors from "cors";
import { generate } from "./chatbot.js";

const app = express();

const port = 3001;

app.use(cors());

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Welcome to AI ChatBox!");
});

app.post("/chat", async (req, res) => {
  try {
    const { message, threadId } = req.body;

    if (!message || !threadId) {
      return res.status(400).json({
        message: "Message and threadId are required!",
      });
    }

    console.log("User:", message);
    console.log("Thread:", threadId);

    const result = await generate(message, threadId);

    res.json({
      message: result,
    });
  } catch (error) {
    console.error("Chat error:", error);

    res.status(500).json({
      message: "Something went wrong. Please try again.",
    });
  }
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});