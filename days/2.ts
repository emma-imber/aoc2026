import { fileStringToCharArray } from "../helpers.ts"

const route = fileStringToCharArray('input/2_real.txt');

const positions = {
    "r": 1,
    "o": 2,
    "y": 3,
    "g": 4,
    "b": 5,
    "v": 6,
}

const calculateRouteDistance = (route: string[]): number => {
    let origin = "r"
    let distance = 0

    for(const destination of route) {
        if(positions[destination] > positions[origin]) {
            distance += positions[destination] - positions[origin]
        } else {
            distance += 6 - (positions[origin] - positions[destination])
        }
        origin = destination
    }

    return distance
}

// part 1
console.log(calculateRouteDistance(route))

// part 2
// essentially this is just a case of sorting the array to look like rrr..vvv..bbb..ggg..yyy..ooo..

const routePriorities = {
    "r": 1,
    "v": 2,
    "b": 3,
    "g": 4,
    "y": 5,
    "o": 6,
}

const optimisedRoute = route.sort(function(a,b){return routePriorities[a]-routePriorities[b]})

console.log(calculateRouteDistance(optimisedRoute))