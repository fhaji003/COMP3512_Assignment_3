const fs = require("node:fs");
const path = require("node:path");

const readJsonFile = (filePath) => {
    const jsonPath = path.join(__dirname, "../data", filePath);
    const content = fs.readFileSync(jsonPath, "utf8");
    return JSON.parse(content);
};

const artists = readJsonFile("artists.json");
const galleries = readJsonFile("galleries.json");
const paintings = readJsonFile("paintings-nested.json");
module.exports = {
    artists, 
    galleries,
    paintings
};