const fs = require("fs");
const path = require("path");
const Module = require("module");

const layer1Path = path.join(__dirname, "layer1_partial_deobfuscated.js");
const layer1Source = fs.readFileSync(layer1Path, "utf8");
const layer1Module = new Module(__filename);
layer1Module.filename = __filename;
layer1Module.paths = Module._nodeModulePaths(path.dirname(__filename));
layer1Module._compile(layer1Source, __filename);
