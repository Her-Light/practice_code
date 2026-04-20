// let item1 = "milk"
// let item2 = "bread"
// let item3 = "eggs"
 
// let items = ["milk", "bread", "eggs", 1 , 2 , 4 , true]

// console.log (items[0])
// console.log(items.length)

// //forEach
// let fruits = ["apple", "banana", "orange", "grape", "mango"]
// let names = ["Esther", "Gift", "Isacc", "Luke", "John"] 

// names.forEach(function(name){
//     console.log("TECH_CRUSH_2026_COHORT_6_BACKEND_DEVELOPMENT " + name)
// } )

// fruits.forEach(function(fruit){
//     console.log("I eat " +fruit)
// } )

//Arrow Functions//map method
let scores = [80, 90, 75, 85, 95]
// let newScores = scores.map( score => score +5)
// let newScores = scores.map( score => {
//     return score +5;

// })
let newScores = scores.map( x => {
    console.log("as a good teacher, I decided to add 5 marks to all my students' scores")
    return x + 5;
})

console.log(newScores)

let students = ["Esther", "Gift", "Isacc", "Luke", "John"]

let nameTag = students.map(function(tag){
    return "TECH_CRUSH_2026_COHORT_6_BACKEND_DEVELOPMENT " + tag
})
console.log(nameTag)

function add(a, b){
    return a + b 
}
for(let x = 0; x < students.length; x++){
    console.log("TECH_CRUSH_2026_COHORT_6_BACKEND_DEVELOPMENT " + students[x])
}