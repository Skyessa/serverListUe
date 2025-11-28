const express = require("express");
const fs = require("fs");
const app = express();
app.use(express.json());

if (!fs.existsSync("servers.json")) fs.writeFileSync("servers.json", "[]");

app.get("/servers", (req, res) => {
  const data = fs.readFileSync("servers.json", "utf8");
  res.json(JSON.parse(data));
});

app.post("/register", (req, res) => {
  const servers = JSON.parse(fs.readFileSync("servers.json", "utf8"));
  servers.push(req.body);
  fs.writeFileSync("servers.json", JSON.stringify(servers, null, 2));
  res.json({ ok: true });
});

app.post("/clear", (req, res) => {
  fs.writeFileSync("servers.json", "[]");
  res.json({ ok: true });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("listening on", PORT));
