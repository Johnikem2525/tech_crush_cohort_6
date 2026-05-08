let items = ["milk" , "milo" , "rice" , 1 , 2 , true]
console.log (items[0])
console.log (items.length)

//forEach
let names = ["esther" , "john" , "doe" , "jane"]
names.forEach(function(name){
console.log("TECH_CRUSH_2026_COHORT_6 " + name)
})



//map method
let scores = [90, 100, 78, 76]
let newScores = scores.map (x=> {
    console.log ("additional five marks added")
    return x + 5
})
console.log (newScores)

let students = ["esther" , "john" , "doe" , "doe"]
let nameTag = students.map (function(name){
    return "TECH_CRUSH_2026_COHORT_6 " + name
})
console.log (nameTag)


//Filter method
let jambScores = [200 , 250 , 300 , 150 , 280, 290, 100]
let passed =jambScores.filter((score)=>{
    return score >= 200
})

let ages = [18 , 16 , 32 , 55]
let adult = ages.filter(function(age){
    return age >= 18
})
console.log (passed)
console.log (adult)

//find
const studentsNames = ["john" , "jane" , "doe" , "smith" , "john"]
const found = studentsNames.find((name) => {
    return name === "john"
})
console.log (found);

//reduce
let cartPrices = [1500 , 800 , 2200 , 450 , 1000]

let total = cartPrices.reduce(function(acc, currentPrice){
    return acc + currentPrice;
},0);
console.log (total);

//push, pop, shift, unshift

let colours = ["red" , "blue" , "green"];
colours.push("yellow");

let lastColour = colours.pop()
console.log (colours);
console.log (lastColour)

let firstColour = colours.shift()
console.log (colours)
console.log (firstColour)

let newLength = colours.unshift("purple")
console.log (colours)
console.log (newLength)