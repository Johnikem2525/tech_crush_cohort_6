//length of string
let stringText = "This is a class on string methods"
console.log (stringText.length)

//Upper and Lower case
let capitalLetter = stringText.toUpperCase()
let smallLetter = stringText.toLowerCase()
console.log(capitalLetter)
console.log(smallLetter)

//trim
let str = "   Hello World!   ";
let trimmedStr = str.trim();
let frontTrimmedStr = str.trimStart();
let endTrimmedStr = str.trimEnd();
console.log(frontTrimmedStr);
console.log(endTrimmedStr);
console.log(trimmedStr);

// application of trim in website login
let signupName = " John";
let signinName = "John";

if(signupName.trim() === signinName.trim()){
    console.log("Welcome back, John")
}else{
    console.log("Invalid login information")
}

//index of
let email = "john@example.com";
console.log (email.indexOf("@"));
console.log (email.indexOf(".com"));
console.log (email.indexOf(2));

//to verify that email address contains @
if(email.indexOf("@") !== -1 && email.indexOf(".com") !== -1){
    console.log("valid email address")
}else{
    console.log("invalid email address")
};

//includes
console.log (email.includes("@"));
console.log (email.includes(".com"));
console.log (email.includes(2));

if(email.includes("@") == true && email.includes(".com") !== false){
    console.log ("valid email".toUpperCase())
}else{
    console.log ("invalid email".toUpperCase())
}

// startsWith && endsWith
//email checker

if (email.startsWith("john") && email.endsWith(".com")){
    console.log("valid email")
}else{
    console.log ("invalid email")
}

//checking file types
let fileName = "invoice.pdf";
// let fileName = "virus.exe";
if (fileName.endsWith(".pdf")){
    console.log ("This is a PDF file. Safe to open");
}else{
    console.log ("unknown file type: " + fileName)
}

//slice  && substring
// both give same result for positive numbers
// but act differently for negative inputs
//while slice counts negative numbers from the end,
//substring sees it as zero

let fullName = "Ibe John Anwani";
console.log (fullName.slice(0,3));
console.log (fullName.slice(9));
console.log (fullName.substring(0,3));
console.log (fullName.substring(9));
console.log (fullName.slice(-6));
console.log (fullName.substring(-6));

//replace && replaceAll
let message = "I love Lagos. Lagos is amazing. Lagos never sleeps";
let newMessage = message.replace ("Lagos","Abuja");
//let newMessage = message.replaceAll ("Lagos","Abuja");
console.log(newMessage);

// realWorld: Maskinng a phone number
let phone = "07012345363";
let masked = phone.replace("12345","*****");
console.log(masked);

 //split
 let courses = "Javascript,Node.js,PostgreSQL,MongoDB"
 let courseList = courses.split(",")
 console.log(courseList)
 console.log(courses.split(""))

 //padStart, padEnd and repeat
 let id ="46"
 console.log (id.padStart(4, "0"))
 console.log (id.padEnd(4, "*"))

 // making a triangle using repeat
 let triangle = "*";
 console.log (triangle);
 console.log (triangle.repeat(2));
 console.log (triangle.repeat(3));
 console.log (triangle.repeat(4));
 console.log (triangle.repeat(5));
 console.log (triangle.repeat(6));
 console.log (triangle.repeat(7));
 console.log (triangle.repeat(8));

 //backticks, dolar sign and curly brackets
 let name ="John";
 let age = 25
 console.log (`Hello, my name is ${name}. I am ${age} years old`)

 