import { fileLinesToArray } from "../helpers.ts"

const idArray = fileLinesToArray('input/1_real.txt');

let idDictionary = {};

idArray.forEach((id) => {
    if(id in idDictionary) {
        idDictionary[id] += 1
    } else {
        idDictionary[id] = 1
    }
})

const idsSortedByFrequency = Object.keys(idDictionary).sort(function(a,b){return idDictionary[b]-idDictionary[a]})

// part 1
console.log(parseInt(idsSortedByFrequency[0]) * parseInt(idsSortedByFrequency[1]) * parseInt(idsSortedByFrequency[2]))

// part 2
console.log(parseInt(idsSortedByFrequency.slice(-1)[0]) * parseInt(idsSortedByFrequency.slice(-2)[0]) * parseInt(idsSortedByFrequency.slice(-3)[0]))