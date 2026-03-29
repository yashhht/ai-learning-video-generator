const fs = require("fs");
const path = require("path");

async function generateVoice(text) {
    const filePath = path.resolve(process.cwd(), "outputs/audio/voice.mp3");

    fs.writeFileSync(filePath, "dummy audio");

    return filePath;
}

module.exports = { generateVoice };