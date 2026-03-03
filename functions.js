// Function - a block {} of code that forms a specific task
// some functions require input(arguments/parameters)

function checkAge(year){
    let age = 2026 - year

    if(age >= 18){
        console.log('Welcome to EABL')
    }else(
        console.log('You are not allowed to this website')
    )
        
} 


// calling/invokingthe function
checkAge(2010)
checkAge(1990)
checkAge(2005)
checkAge(2022)


// write a function that checks if an input/given number is divisible by 5


function checkNumberIsDivisibleBy5(number){
let remainder = number % 5;

if(remainder === 0){
    console.log('The number is divisible by 5')
}else{
    console.log('The number is not divisible by 5')
}
}
checkNumberIsDivisibleBy5(1000)


// == comparison -- allows for type coersion
console.log (6 === '6')

// return value --- theoutput/result of a function


function multiplynumbers(first,second,third){
    return first * second * third

}
// the return values stores the result in the function call(like variable)


// write a function that takes in a number ,  returns true if even and false if a number is odd

 // write a function that takes a string and returns the number of characters in the string

// write a function that atkes an array of numbers as input , uses a loop to calculate the average of the number in the array


// arrays and string , object

function isEven(number) {
  return number % 2 === 0;
}
console.log(isEven(4));
console.log(isEven(7));


function countCharacters(str) {
  return str.length;
}
console.log(countCharacters("Hello, world!"));


function calculateAverage(numbers) {
  let sum = 0;
  for (let i = 0; i < numbers.length; i++) {
    sum += numbers[i];
  }
  return sum / numbers.length;
}
console.log(calculateAverage([10, 20, 30, 40, 50]));