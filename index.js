const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("🚀 CI/CD Pipeline Deployed Successfully!");
});

const PORT = 4000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
