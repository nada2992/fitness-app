// server.js

import express from "express";
import fs from "fs";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";

const app = express();
app.use(cors());

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use("/assets", express.static(path.join(__dirname, "assets")));

const exercises = JSON.parse(
  fs.readFileSync(path.join(__dirname, "exercises.json"), "utf-8")
);

// ✅ FINAL CORRECTED API ROUTE
app.get("/api/exercises/bodypart/:bodyPart", (req, res) => {
  try {
    const { bodyPart } = req.params;
    const results = exercises.filter(
      (ex) => ex.bodyPart.toLowerCase() === bodyPart.toLowerCase()
    );

    // The faulty line that was here has been REMOVED.

    const formatted = results.map((ex) => {
      // 'gifPath' is now correctly defined and scoped inside the map.
      const gifPath = ex.gifUrl || "";
      return {
        ...ex,
        gifUrl: gifPath.startsWith(".")
          ? `http://192.168.0.105:5000${gifPath.replace(".", "")}`
          : gifPath,
      };
    });

    res.json(formatted);
  } catch (error) {
    // It's good practice to log server errors and send a clear response.
    console.error("🚨 Server error:", error);
    res.status(500).json({ message: "An internal server error occurred." });
  }
});

const PORT = 5000;
app.listen(PORT, "0.0.0.0", () =>
  console.log(`✅ Server running on http://192.168.0.105:${PORT}`)
);
