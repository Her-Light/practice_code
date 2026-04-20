//forEach Method
//1
const knumbers = [2, 4, 6, 8, 10];

knumbers.forEach(function(num) {
  console.log(num * 2);
});

//2
const names = ["Esther", "John", "Ada", "Mike"];

names.forEach(function(name) {
  console.log("Hello " + name + "!");
});


//Array Map Method
//1
const vnumbers = [1, 2, 3, 4, 5];

const squaredNumbers = vnumbers.map(function(num) {
  return num * num;
});

console.log(squaredNumbers);

//2
const prices = [100, 200, 300];

const discountedPrices = prices.map(function(price) {
  return price * 0.9; // 10% discount
});

console.log(discountedPrices);

//fliter method
//1
const values = [5, 12, 8, 20, 3];

const filteredvalues = values.filter(function(num) {
  return num > 10;
});

console.log(filteredvalues);

//2
const ages = [15, 22, 17, 30, 18];

const adults = ages.filter(function(age) {
  return age >= 18;
});

console.log(adults);

//Optional Chaining

const numbers = [10, 15, 20, 25, 30];

const result = numbers
  .filter(function(num) {
    return num > 20;
  })
  .map(function(num) {
    return num * 2;
  });

console.log(result);