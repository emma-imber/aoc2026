import { fileLinesToArray } from "../helpers.ts";

const rows = fileLinesToArray("input/3_real.txt");
const treeGrid = rows.map((row) => row.split(""));

const xRange = treeGrid[0].length;
const yRange = treeGrid.length;

// part 1

const numberOfSquaresForCorner = (startX: number, startY: number): number => {
  let newX = startX + 1;
  let newY = startY + 1;
  let squareCount = 0;

  while (newX < xRange && newY < yRange) {
    if (
      treeGrid[newY][startX] === "#" &&
      treeGrid[startY][newX] === "#" &&
      treeGrid[newY][newX] === "#"
    ) {
      squareCount++;
    }
    newX++;
    newY++;
  }

  return squareCount;
};

let squareCount = 0;

for (let y = 0; y < yRange; y++) {
  for (let x = 0; x < xRange; x++) {
    if (treeGrid[y][x] === "#") {
      squareCount += numberOfSquaresForCorner(x, y);
    }
  }
}

console.log(squareCount);

// part 2
// if we have top 2 corners of a rotated square (a,b), (c,d), the other corners will be located at (a-(d-b), b+(c-a)) and (c-(d-b), d+(c-a))

const numberOfRotatedSquaresForCorner = (
  startX: number,
  startY: number
): number => {
  // start going through row y + 1, look for a tree, if there's a tree, work out rotated co-ords using above formula
  let currentY = startY + 1;
  let rotatedSquareCount = 0;

  while (currentY < yRange) {
    let currentX = startX;
    while (currentX < xRange) {
      if (treeGrid[currentY][currentX] === "#") {
        const y3 = currentY + (currentX - startX)
        const x3 = currentX - (currentY - startY)
        const y4 = startY + (currentX - startX)
        const x4 = startX - (currentY - startY)
        if(y3 >= 0 && y3 < yRange && x3 >=0 && x3 < xRange && y4 >= 0 && y4 < yRange && x4 >=0 && x4 < xRange) {
            if (
                treeGrid[y3][x3] === "#" &&
                treeGrid[y4][x4] === "#"
            ) {
                rotatedSquareCount++;
                console.log(`(${startX},${startY}), (${currentX},${currentY}), (${x3},${y3}), (${x4},${y4})`)
            }
        }
      }
      currentX++;
    }
    currentY++;
  }

  return rotatedSquareCount;
};

let totalSquareCount = 0;

for (let y = 0; y < yRange; y++) {
  for (let x = 0; x < xRange; x++) {
    if (treeGrid[y][x] === "#") {
      totalSquareCount += numberOfRotatedSquaresForCorner(x, y);
    }
  }
}

console.log(totalSquareCount);