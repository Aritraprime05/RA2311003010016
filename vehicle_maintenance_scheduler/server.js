const express = require("express");
const routes = require("./routes");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.post("/logs", (req, res) => {
  console.log("Log received:", req.body);
  res.status(201).json({ message: "Log saved" });
});

app.use("/", routes);

app.listen(PORT, () => {
  console.log(`Vehicle maintenance scheduler running on http://localhost:${PORT}`);
});

module.exports = app;
