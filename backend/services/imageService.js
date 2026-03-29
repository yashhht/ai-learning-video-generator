const fs = require("fs");
const path = require("path");

async function generateImage(text, i) {
    const filePath = path.resolve(process.cwd(), "outputs/images/image.jpg");

    fs.writeFileSync(filePath, "dummy image");

    return filePath;
}

module.exports = { generateImage };