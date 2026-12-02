import fs from 'fs';

const fileLinesToArray = (filePath: string): string[] =>
    fs.readFileSync(filePath).toString().split("\n");

const fileStringToCharArray = (filePath: string): string[] =>
    fs.readFileSync(filePath).toString().split("");


export { fileLinesToArray, fileStringToCharArray }