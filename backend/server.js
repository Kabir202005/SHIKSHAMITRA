import express from "express";
import cors from "cors";
import multer from "multer";
import path from "path";
import fs from "fs";

const app = express();

app.use(cors());
app.use(express.json());


// Create uploads folder if it doesn't exist
const uploadFolder = path.join(process.cwd(), "uploads");
if (!fs.existsSync(uploadFolder)) fs.mkdirSync(uploadFolder);

// Multer setup
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadFolder);
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  },
});
const upload = multer({ storage });

// Serve uploaded files statically
app.use("/uploads", express.static(uploadFolder));

// Upload endpoint
app.post("/upload", upload.single("video"), (req, res) => {
  if (!req.file) return res.status(400).send("No file uploaded");

  // Return video info to frontend
  const videoData = {
    url: `http://localhost:5000/uploads/${req.file.filename}`,
    filename: req.file.originalname,
    title: req.file.originalname,
    subject: "General", // You can add form field later to set subject dynamically
  };

  // Here you can also save videoData to MongoDB if you want persistence
  res.json(videoData);
});

// Example GET videos (temporary, in-memory)
let videoList = [];
app.get("/videos", (req, res) => {
  res.json(videoList);
});

// Start server
app.listen(5000, () => console.log("Server running on port 5000"));
