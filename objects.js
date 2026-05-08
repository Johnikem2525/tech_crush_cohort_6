let student = {
    name : "john ibe" ,
    school : "AE-FUNAI" ,
    dept : "EEE" ,
    level : "500l" ,
    regNo : "2021/EN/19320"
};
// obtaining individual elements
console.log ("my name is " + student.name)
console.log ("i am a student of " + student["school"])
console.log ("in the department of " + student.dept)
console.log ("currently in " + student.level)
console.log ("with reg no: " + student["regNo"])

//destructuring an object and renaming a key 
let {name : newName , school : newSchool, dept :newDept , level : newLevel , regNo : newRegNo} = student
console.log (newName)
console.log (newSchool)
console.log (newDept)
console.log (newLevel)
console.log (newRegNo)


//spread operator

let profile = {name : "john" , age : 25};
let updatedProfile = {
    ...profile , city : "abuja"
}
console.log (updatedProfile)


const user = {
    name: "John",
    password: "12345",
    isMale: true,
    city : "Awka",
    age : 25
}

console.log (Object.keys(user))
console.log (Object.values(user))
console.log (Object.entries(user))
//for in
for (let key in user){
    console.log ("these are the keys: " + key)
    console.log ("these are the values:" + user[key])
}
