const fs = require("fs");
const path = require("path");
const Module = require("module");

const layer2Path = path.join(__dirname, "layer2_deobfuscated_source.js");
const layer2Source = fs.readFileSync(layer2Path, "utf8");
const layer2Module = new Module(__filename);
layer2Module.filename = __filename;
layer2Module.paths = Module._nodeModulePaths(path.dirname(__filename));
layer2Module._compile(layer2Source, __filename);
