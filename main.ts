const fs = require("fs");
const n = fs.readdirSync("/input")[0];
fs.writeFileSync("/output/" + n.slice(0, -2) + "out",
  fs.readFileSync("/input/" + n, "utf8").replace(/[a-z]/gi, c =>
    c < "a" ? c.toLowerCase() : c.toUpperCase()));
