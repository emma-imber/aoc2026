import fs from 'fs';

const fileLinesToArray = (filePath: string): string[] =>
    fs.readFileSync(filePath).toString().split("\n");

export { fileLinesToArray }