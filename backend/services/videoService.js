const fs = require("fs");
const path = require("path");
const outputPath = path.join(__dirname, "../../outputs/videos/output.mp4");

async function createVideo(images, audio) {
    const filePath = outputPath;

    fs.writeFileSync(filePath, "dummy video");

    return filePath;
}

module.exports = { createVideo };