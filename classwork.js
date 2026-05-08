// question 1: using the map method, create a new array where each number is doubled
const numbers = [1 , 2 , 3 , 4 , 5]

// question 2: return scores greater than or equal to 100
const scores = [250 , 300 , 350 , 200 , 400 , 180 , 160]

// question 3: get me sum of all items in the array
const sum = [2000 , 3000 , 400 , 100 , 600]

// question 4: add "green" to the end of the array and remove "red" from the array
const colours = ["blue" , "yellow" , "red"]

// answers
// 1
const doubled = numbers.map ((num) => {
   return num * 2
})
console.log (doubled)

//2
const newScores = scores.filter ((score)=>{
    return score >= 100;
})
console.log (newScores)

//3
const itemsSum = sum.reduce ((acc , increment)=>{
    return acc + increment 
}, 0)
console.log (itemsSum);

//4
const green = colours.push ("green")
console.log (green)
const red = colours.pop ("red")
console.log (red)