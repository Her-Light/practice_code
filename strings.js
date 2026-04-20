//length of a string
// let stringText = "Welcome to JavaScript Class";
// //let arr = ["Amara", "Welcome to USA"]
// console.log(stringText.length)
// // console.log(arr.length)

// // to UpperCase and toLowerCase
// let capitalLetter = stringText.toUpperCase()
// let smallLetter = stringText.toLowerCase()  
// // let capitalLetter = stringText.toLocaleUpperCase()
// // let smallLetter = stringText.toLocaleLowerCase()  
// console.log(capitalLetter)
// console.log(smallLetter)

// // trim method trim starts and trim end
// let str = "   Hello World!   ";
// let trimmedStr = str.trim();
// let frontTrimmedStr = str.trimStart();
// let endTrimmedStr = str.trimEnd();
// console.log(trimmedStr);
// console.log(frontTrimmedStr);
// console.log(endTrimmedStr);

// let signupName = " Amara";
// let signinName = "Amara";

// if (signupName.trim() === signinName){
//     console.log("Welcome back, Amara!")
// }else {
//     console.log("Please sign up to continue.")
// }

// // indexOf method and includes method
// let user_email = "ebubechukwujeff@techcrush@gmail.com"
// let email_index = user_email.indexOf("john")
// console.log(email_index)

// let email_contains_at = user_email.includes("amara")
// console.log(email_contains_at)

// //startsWith and endsWith method
// let userName = "Techcrush Amara 1";

// let starts = userName.startsWith("crush");
// console.log(starts)

// let ends = userName.endsWith("1");
// console.log(ends)

// // slice and substring method
// let testString = "My name is Esther!";
// let slicedString = testString.slice(-5)
// let substringString = testString.substring(-5);
// console.log(slicedString)
// console.log(substringString)

//replace and replaceAll method
let text = "Amara is a techie. Amara loves coding. Amara is a software developer.";
let replacedText = text.replace("Amara", "She");
let replacedAllText = text.replaceAll("Amara", "She");
console.log(replacedText);
console.log(replacedAllText)

//split method
const sentence = "LANGUAGE: JAVASCRIPT, python, java, C++";
let splitSentence = sentence.split(", "); // return datatype is an array
console.log(splitSentence)

let example = "Amara is a software developer, She loves teaching, Jeff is her best student.";
// let splitExample = example.split(",") // return datatype is an array;
// console.log(splitExample)]
console.log(example.split(","))