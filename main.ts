import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
const file = readdirSync('/input')[0];
const value = readFileSync('/input/' + file);
for (let i = 0; i < value.length; i += 1) {
  if ((value[i] | 32) > 96 && (value[i] | 32) < 123) value[i] ^= 32;
}
writeFileSync('/output/' + file.slice(0, -2) + 'out', value);
