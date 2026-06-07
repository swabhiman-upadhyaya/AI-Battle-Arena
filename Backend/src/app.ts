import express from "express";
import runGraph from "./ai/graph.ai.js";

const app = express();

app.get("/health", (req, res) => {
  res.status(200).json({ status: "ok" })
})

app.post("/use-graph", async (req, res) => {
  const result = await runGraph("Write an factorial function in javaScript.")

  res.send(result)
})

export default app;