

console.log("new server version is running");
require("dotenv").config();
console.log("key:", process.env.GROQ_API_KEY);

const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();
app.use(cors());
app.use(express.json());

// ✅ ABSOLUTE PATH FIX (NO MORE 404 EVER)
const outputsPath = path.join(__dirname, "..", "outputs");
app.use("/outputs", express.static(require("path").join(__dirname, "../outputs")));

// app.use("/outputs", express.static(outputsPath));

console.log("Serving static from:", outputsPath);


app.use("/outputs", express.static(path.join(__dirname, "../outputs")));

const { generateScript } = require("./services/gptService");
const { generateVoice } = require("./services/ttsService");
const { createVideo } = require("./services/videoService");
const { generateImage } = require("./services/imageService");

// app.post("/generate", async (req, res) => {
//     try {
//         const { topic } = req.body;

//         const script = await generateScript(topic);

//         // 🔥 send response instantly
//         res.json({
//             script,
//             video: "http://localhost:3000/outputs/videos/output.mp4"
//         });

//         // 🔥 background processing
//         (async () => {
//             const image = await generateImage(script, 0);
//             const audio = await generateVoice(script);
//             await createVideo([image], audio);
//             console.log("Video created");
//         })();

//     } catch (err) {
//         console.error(err);
//         res.status(500).json({ error: "failed" });
//     }
// });
app.post("/generate", async (req, res) => {
    const { topic } = req.body;

    res.json({
        script: "This is demo script for " + topic,
        video: "http://localhost:3000/outputs/videos/output.mp4"
    });
});

app.listen(3000, () => {
    console.log("Server running http://localhost:3000");
});

