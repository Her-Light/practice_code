let str = "Coding is fun!";
//extract the word "coding"
let word = str.slice(0, 6);
console.log(word)

let fun = str.substring(10, 13);
console.log(fun)

console.log(str.slice(6, 8))    
console.log(str.substring(8, 10))

const colors = "red, green, blue, yellow"
const comma = colors.split(",")
console.log(comma)
const joined = comma.join(" -")
console.log(joined)

console.log('Osaji Ebubechukwu Jeff'.split('').join("-"))