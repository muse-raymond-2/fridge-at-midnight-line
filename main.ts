// Midnight fridge, one sentence.
const fs = require("node:fs");

const line =
  "At midnight I opened the fridge for water, but the leftover cake stole the spotlight, bowed beneath its plastic dome, and somehow I ended up applauding with a fork.";

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", line + "\n");
console.log(line);
