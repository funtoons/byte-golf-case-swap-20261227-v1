import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
const [name] = readdirSync('/input');
writeFileSync('/output/' + name.slice(0, -2) + 'out', readFileSync('/input/' + name).map((b) => b^32*((b|32)-97>>>0<26)));
