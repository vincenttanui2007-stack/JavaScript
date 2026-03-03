// loops and conditions 
// condotion and stateent -- a control structure that allows execution of code based on a condition / when a conditions is true 


if(100 > 52){
    console.log("hello world!!! we are right!")
 }
else{
    console.log('tumechoma!!!!')
}
let mathScore = 55
if(mathScore > 100 || mathScore < 0){
    console.log('Invalid mark!')
}
else if(mathScore <= 50){
    console.log('Failure!!!!!')
}

else if(mathScore >= 80){
    console.log('Grade: A')
}
else if(mathScore < 65){
    console.log('Grade: C')
}
else if(mathScore <= 80){
    console.log('Grade; B')
}
else{
    console.log('Grade: A')
}
// block {}
// task - convert this scoring logic to use switch statement syntax



// LOOP --- allows u to run a block of code repeatedly for a finite no. of times
// for, while, do while
// starting point + condition for stopping + change(increment/decrement)

const albertClassMarks = [32,67,90,56,74,99,70,55]
for(let studentNumber = 0; studentNumber < albertClassMarks.length; studentNumber++){
    mathScore = albertClassMarks[studentNumber]
    console.log('Mark: ' + mathScore)
                                                  if(mathScore > 100 || mathScore < 0){
    console.log('Invalid mark!')
}
else if(mathScore <= 50){
    console.log('Failure!!!!!')
}

else if(mathScore >= 80){
    console.log('Grade: A')
}
else if(mathScore < 65){
    console.log('Grade: C')
}
else if(mathScore <= 80){
    console.log('Grade; B')
}
else{
    console.log('Grade: A')
}
console.log('******************')
}