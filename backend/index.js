import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

function convertTone(text) {
  return text
    .replace(/\bim\b/gi, "I am")
    .replace(/\bu\b/gi, "you")
    .replace(/\basap\b/gi, "as soon as possible")
    .replace(/\brn\b/gi, "right now")
    .replace(/\bcuz\b/gi, "because");
}

app.post("/convert", (req, res) => {
  const { text } = req.body;
  if (!text) return res.json({ result: "No text provided" });
  const formal = convertTone(text);
  res.json({ result: formal });
});

app.listen(5000, () => {
  console.log("Backend running on port 5000");
});