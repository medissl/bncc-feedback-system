const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let feedbacks = [];

app.post("/api/feedback", (req, res) => {
    const newFeedback = {
        id: Date.now(),
        ...req.body,
        createdAt: new Date().toISOString(),
        status: "open"
    };
    feedbacks.push(newFeedback);
    res.status(201).json(newFeedback);
});

app.get("/api/feedback", (req, res) => {
    res.json(feedbacks);
});

app.put("/api/feedback/:id", (req, res) => {
    const { id } = req.params;
    const index = feedbacks.findIndex(f => f.id == id);

    if (index === -1) return res.status(404).json({ error: "Not found" });

    feedbacks[index] = { ...feedbacks[index], ...req.body };
    res.json(feedbacks[index]);
});

app.delete("/api/feedback/:id", (req, res) => {
    const { id } = req.params;
    feedbacks = feedbacks.filter(f => f.id != id);
    res.json({ message: "Deleted" });
});

app.delete("/api/feedback/:id", (req, res) => {
  const id = req.params.id;
  feedbacks.splice(id, 1);
  res.send({ message: "Deleted" });
});

app.put("/api/feedback/:id", (req, res) => {
  const id = req.params.id;
  const { rating } = req.body;

  if (feedbacks[id]) feedbacks[id].rating = rating;

  res.send({ message: "Updated" });
});

app.listen(3000, () => console.log("Server running at http://localhost:3000"));
