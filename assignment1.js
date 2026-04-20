//Task 1
//Variable Creation;
let customerName = "Nadir";
let customerAge = 32;
let bookTitle = "Introduction to Heamatology";
let bookPrice = 2000;
let quantity = 4;
let isStudent = false;

//Task 2
//Arithmetic Operators;
let totalPrice = bookPrice * quantity;

//Task 3
//Comparison Operators;
let isAdult = customerAge >= 18;
let buyingManyBooks = quantity > 2;
let isBookTwoThousand = bookPrice === 5000;

//Task 4
//Non-Primitive Data Usage;
const customerOrder = {
    customerName: customerName,
    bookTitle: bookTitle,
    quantity: quantity,
    totalPrice: totalPrice
};

//Task 5
//Print Result;
console.log(customerName);
console.log(bookTitle);
console.log(bookPrice);
console.log(totalPrice);
console.log(isAdult);
console.log(isBookTwoThousand)