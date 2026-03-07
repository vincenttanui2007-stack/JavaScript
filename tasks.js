// collection of utility functions for array and string tasks
// variable names are intentionally verbose for clarity

// 1. sumArray: returns the sum of all numbers in an array
function sumArray(numberList) {
    let sumTotal = 0;
    for (const individualNumber of numberList) {
        sumTotal += individualNumber;
    }
    return sumTotal;
}
console.log(sumArray([1, 2, 3, 4]));

// 2. maxInArray: returns the largest number in an array
function maxInArray(numberArray) {
    if (numberArray.length === 0) return undefined;
    let currentMax = numberArray[0];
    for (const individualNumber of numberArray) {
        if (individualNumber > currentMax) currentMax = individualNumber;
    }
    return currentMax;
}
console.log(maxInArray([1, 5, 3, 9, 2]));

// 3. countEvenNumbers: counts how many even numbers are in an array
function countEvenNumbers(numberArray) {
    let evenCount = 0;
    for (const individualNumber of numberArray) {
        if (individualNumber % 2 === 0) evenCount++;
    }
    return evenCount;
}
console.log(countEvenNumbers([1, 2, 3, 4, 5, 6]));

// 4. indexOfFirstNegative: returns index of first negative or -1 if none
function indexOfFirstNegative(numberArray) {
    for (let currentIndex = 0; currentIndex < numberArray.length; currentIndex++) {
        if (numberArray[currentIndex] < 0) return currentIndex;
    }
    return -1;
}
console.log(indexOfFirstNegative([1, 2, -3, 4]));

// 5. positiveNumbers: returns a new array with only positive numbers
function positiveNumbers(numberArray) {
    const positiveList = [];
    for (const individualNumber of numberArray) {
        if (individualNumber > 0) positiveList.push(individualNumber);
    }
    return positiveList;
}
console.log(positiveNumbers([-1, 2, -3, 4]));

// 6. existsInArray: checks if a given number exists in an array
function existsInArray(numberArray, targetNumber) {
    for (const individualNumber of numberArray) {
        if (individualNumber === targetNumber) return true;
    }
    return false;
}
console.log(existsInArray([1, 2, 3], 2));

// 7. minInArray: returns the smallest number in an array
function minInArray(numberArray) {
    if (numberArray.length === 0) return undefined;
    let currentMin = numberArray[0];
    for (const individualNumber of numberArray) {
        if (individualNumber < currentMin) currentMin = individualNumber;
    }
    return currentMin;
}
console.log(minInArray([5, 2, 8, 1]));

// 8. countOccurrences: counts how many times a specific value appears in an array
function countOccurrences(itemArray, targetValue) {
    let occurrenceCount = 0;
    for (const element of itemArray) {
        if (element === targetValue) occurrenceCount++;
    }
    return occurrenceCount;
}
console.log(countOccurrences([1, 2, 2, 3, 2], 2));

// 9. allGreaterThanTen: returns true if all numbers are > 10
function allGreaterThanTen(numberArray) {
    for (const individualNumber of numberArray) {
        if (individualNumber <= 10) return false;
    }
    return true;
}
console.log(allGreaterThanTen([15, 20, 11]));

// 10. sumOddNumbers: sum of all odd numbers in an array
function sumOddNumbers(numberArray) {
    let oddSum = 0;
    for (const individualNumber of numberArray) {
        if (individualNumber % 2 !== 0) oddSum += individualNumber;
    }
    return oddSum;
}
console.log(sumOddNumbers([1, 2, 3, 4, 5]));

// 11. averageArray: returns the average of the numbers in an array
function averageArray(numberArray) {
    if (numberArray.length === 0) return undefined;
    return sumArray(numberArray) / numberArray.length;
}
console.log(averageArray([2, 4, 6]));

// 12. rangeDifference: difference between largest and smallest numbers
function rangeDifference(numberArray) {
    if (numberArray.length === 0) return undefined;
    return maxInArray(numberArray) - minInArray(numberArray);
}
console.log(rangeDifference([1, 5, 3, 9]));

// 13. doubleArray: returns new array with all numbers multiplied by 2
function doubleArray(numberArray) {
    const doubledList = [];
    for (const individualNumber of numberArray) {
        doubledList.push(individualNumber * 2);
    }
    return doubledList;
}
console.log(doubleArray([1, 2, 3]));

// 14. lastElement: returns the last element of an array
function lastElement(elementArray) {
    if (elementArray.length === 0) return undefined;
    return elementArray[elementArray.length - 1];
}
console.log(lastElement([1, 2, 3, 4]));

// 15. foundAtEvenIndex: true if number found at an even index
function foundAtEvenIndex(elementArray, targetElement) {
    for (let evenIndex = 0; evenIndex < elementArray.length; evenIndex += 2) {
        if (elementArray[evenIndex] === targetElement) return true;
    }
    return false;
}
console.log(foundAtEvenIndex([10, 20, 30, 40], 30));

// 16. countGreaterThan: counts how many numbers are greater than a given value
function countGreaterThan(numberArray, thresholdValue) {
    let greaterCount = 0;
    for (const individualNumber of numberArray) {
        if (individualNumber > thresholdValue) greaterCount++;
    }
    return greaterCount;
}
console.log(countGreaterThan([1, 5, 3, 8, 2], 3));

// 17. sumAtEvenIndexes: sum of numbers at even indexes
function sumAtEvenIndexes(numberArray) {
    let evenIndexSum = 0;
    for (let evenIndex = 0; evenIndex < numberArray.length; evenIndex += 2) {
        evenIndexSum += numberArray[evenIndex];
    }
    return evenIndexSum;
}
console.log(sumAtEvenIndexes([10, 20, 30, 40, 50]));

// 18. isSortedAscending: returns true if array is sorted in ascending order
function isSortedAscending(numberSequence) {
    for (let sequenceIndex = 1; sequenceIndex < numberSequence.length; sequenceIndex++) {
        if (numberSequence[sequenceIndex] < numberSequence[sequenceIndex - 1]) return false;
    }
    return true;
}
console.log(isSortedAscending([1, 2, 3, 4]));

// 19. secondLargest: returns the second largest number in an array
function secondLargest(numberArray) {
    if (numberArray.length < 2) return undefined;
    let largestValue = -Infinity;
    let secondLargestValue = -Infinity;
    for (const individualNumber of numberArray) {
        if (individualNumber > largestValue) {
            secondLargestValue = largestValue;
            largestValue = individualNumber;
        } else if (individualNumber > secondLargestValue && individualNumber < largestValue) {
            secondLargestValue = individualNumber;
        }
    }
    return secondLargestValue === -Infinity ? undefined : secondLargestValue;
}
console.log(secondLargest([5, 2, 8, 1, 9]));

// 20. countPositiveEven: number of elements that are both positive and even
function countPositiveEven(numberArray) {
    let positiveEvenCount = 0;
    for (const individualNumber of numberArray) {
        if (individualNumber > 0 && individualNumber % 2 === 0) positiveEvenCount++;
    }
    return positiveEvenCount;
}
console.log(countPositiveEven([2, -4, 6, -3, 8]));

// 21. countChar: counts how many times a specific character appears in a string
function countChar(inputString, character) {
    let characterCount = 0;
    for (const currentChar of inputString) {
        if (currentChar === character) characterCount++;
    }
    return characterCount;
}
console.log(countChar("hello", "l"));

// 22. countVowels: returns the number of vowels in a string
function countVowels(inputString) {
    const vowelsString = 'aeiouAEIOU';
    let vowelCount = 0;
    for (const currentChar of inputString) {
        if (vowelsString.includes(currentChar)) vowelCount++;
    }
    return vowelCount;
}
console.log(countVowels("Hello"));

// 23. reverseString: reverses a string
function reverseString(inputString) {
    let reversedString = '';
    for (let positionIndex = inputString.length - 1; positionIndex >= 0; positionIndex--) {
        reversedString += inputString[positionIndex];
    }
    return reversedString;
}
console.log(reverseString("hello"));

// 24. isPalindrome: checks if string reads the same forwards/backwards
function isPalindrome(inputString) {
    const reversedString = reverseString(inputString);
    return inputString === reversedString;
}
console.log(isPalindrome("racecar"));

// 25. countWords: counts number of words separated by single space
function countWords(inputString) {
    if (inputString.length === 0) return 0;
    const trimmedString = inputString.trim();
    if (trimmedString === '') return 0;
    return trimmedString.split(' ').length;
}
console.log(countWords("hello world test"));
// 26. primeNumbersInArray: returns array of all prime numbers found in input array
function primeNumbersInArray(numberArray) {
    const primeList = [];
    for (const numberToCheck of numberArray) {
        let isPrimeFlag = true;
        if (numberToCheck <= 1) {
            isPrimeFlag = false;
        } else {
            for (let divisorValue = 2; divisorValue <= Math.sqrt(numberToCheck); divisorValue++) {
                if (numberToCheck % divisorValue === 0) {
                    isPrimeFlag = false;
                    break;
                }
            }
        }
        if (isPrimeFlag) {
            primeList.push(numberToCheck);
        }
    }
    return primeList;
}
console.log(primeNumbersInArray([2, 3, 4, 5, 6, 7, 8, 9, 10]));
// 27. checks if a number is palindrome
//palindrome is a number that reads the same forwards and backwards, like 121 or 1331
function isNumberPalindrome(numberToCheck) {
    const numberString = numberToCheck.toString();
    return isPalindrome(numberString);
}
console.log(isNumberPalindrome(121));
console.log(isNumberPalindrome(123));
console.log(isNumberPalindrome(134241));
console.log(isNumberPalindrome(1331));