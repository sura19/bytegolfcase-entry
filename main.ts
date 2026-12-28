import fs from "node:fs";

const input = process.env.MAKEFUN_INPUT_DIR || "/input";
const output = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = fs.readdirSync(input)[0];
const data = fs.readFileSync(input + "/" + name);
for (let i = 0; i < data.length; i++) {
  const c = data[i] | 32;
  if (c > 96 && c < 123) data[i] ^= 32;
}
fs.writeFileSync(output + "/" + name.replace(/in$/, "out"), data);
