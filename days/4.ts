import { fileLinesToArray } from "../helpers.ts";

const barcodes = fileLinesToArray("input/4_real.txt");

const windowsMatchEachOther = (repeatingWindowSize: number, windows: string[]): boolean => {
    let matches = true
    // loop over each position in every window to check possible chars at that position
    for(let i = 0; i < repeatingWindowSize; i++) {
        let charsAtPosition = new Set<string>()
        windows.forEach((window) => {
            // check if undefined as last window may be shorter than window size
            if(window[i] !== undefined) {
                charsAtPosition.add(window[i]) 
            }
        })
        // remove ? wildcard
        charsAtPosition.delete('?')
        if(charsAtPosition.size > 1) {
            matches = false
            break
        }
    }
    return matches
}

const findInstructionSizeTotal = (barcodes: string[]): number => {
    let instructionTotal = 0

    barcodes.forEach((barcode) => {
        // loop through possible repeating windows, increasing in length, break at the first one that works
        for(let repeatingWindowSize = 1; repeatingWindowSize <= barcode.length; repeatingWindowSize++) {
            const matchRegex = new RegExp(`.{1,${repeatingWindowSize}}`, 'g')
            const windows = barcode.match(matchRegex)
            if(windows) {
                const checkIfWindowsMatch = windowsMatchEachOther(repeatingWindowSize, windows)
                if(checkIfWindowsMatch) {
                    instructionTotal += repeatingWindowSize
                    break
                }
            }  
        }
    })

    return instructionTotal
}

// part 1
console.log(findInstructionSizeTotal(barcodes))

// part 2
console.log(findInstructionSizeTotal([barcodes.join("")]))