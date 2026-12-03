import express from "express";
import path from "path";

const app = express();
const port = process.env.PORT || 3000;

// Servira statične datoteke iz mape "public"
app.use(express.static(path.join(__dirname, "public")));

app.listen(port, () => console.log(`Server na portu ${port}`));