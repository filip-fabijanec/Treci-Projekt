import express from "express";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename); 

const app = express();
const port = process.env.PORT || 3000;

// statika: css i js
app.use(express.static(path.join(__dirname, "public")));

// glavna stranica
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "index.html"));
});

app.listen(port, () => console.log(`Server na portu ${port}`));