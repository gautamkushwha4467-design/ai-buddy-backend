const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.post("/api/ai/predict", (req, res) => {
  const { skills = [] } = req.body;

  let career = "Software Developer";

  if (skills.includes("design")) career = "UI/UX Designer";
  if (skills.includes("data")) career = "Data Scientist";

  res.json({ career });
});

app.post("/api/ai/roadmap", (req, res) => {
  const { career } = req.body;

  const roadmap = [
    "Learn basics",
    "Build projects",
    "Advanced concepts",
    "Apply for internships"
  ];

  res.json({ steps: roadmap });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log("Server running"));
