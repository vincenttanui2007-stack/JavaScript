// collection of utility functions for array and string tasks

// 1. sumArray: returns the sum of all numbers in an array
function sumArray(numbers) {
    let total = 0;
    for (const n of numbers) {
        total += n;
    }
    return total;
}
console.log(sumArray([1, 2, 3, 4])); 

// 2. maxInArray: returns the largest number in an array
function maxInArray(arr) {
    if (arr.length === 0) return undefined;
    let max = arr[0];
    for (const n of arr) {
        if (n > max) max = n;
    }
    return max;
}
console.log(maxInArray([1, 5, 3, 9, 2]));

// 3. countEvenNumbers: counts how many even numbers are in an array
function countEvenNumbers(arr) {
    let count = 0;
    for (const n of arr) {
        if (n % 2 === 0) count++;
    }
    return count;
}

// 4. indexOfFirstNegative: returns index of first negative or -1 if none
function indexOfFirstNegative(arr) {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] < 0) return i;
    }
    return -1;
}

// 5. positiveNumbers: returns a new array with only positive numbers
function positiveNumbers(arr) {
    const positives = [];
    for (const n of arr) {
        if (n > 0) positives.push(n);
    }
    
    return positives;
}

// 6. existsInArray: checks if a given number exists in an array
function existsInArray(arr, num) {
    for (const n of arr) {
        if (n === num) return true;
    }
    return false;
}

// 7. minInArray: returns the smallest number in an array
function minInArray(arr) {
    if (arr.length === 0) return undefined;
    let min = arr[0];
    for (const n of arr) {
        if (n < min) min = n;
    }
    return min;
}

// 8. countOccurrences: counts how many times a specific value appears in an array
function countOccurrences(arr, value) {
    let count = 0;
    for (const item of arr) {
        if (item === value) count++;
    }
    return count;
}

// 9. allGreaterThanTen: returns true if all numbers are > 10
function allGreaterThanTen(arr) {
    for (const n of arr) {
        if (n <= 10) return false;
    }
    return true;
}

// 10. sumOddNumbers: sum of all odd numbers in an array
function sumOddNumbers(arr) {
    let sum = 0;
    for (const n of arr) {
        if (n % 2 !== 0) sum += n;
    }
    return sum;
}

// 11. averageArray: returns the average of the numbers in an array
function averageArray(arr) {
    if (arr.length === 0) return undefined;
    return sumArray(arr) / arr.length;
}

// 12. rangeDifference: difference between largest and smallest numbers
function rangeDifference(arr) {
    if (arr.length === 0) return undefined;
    return maxInArray(arr) - minInArray(arr);
}

// 13. doubleArray: returns new array with all numbers multiplied by 2
function doubleArray(arr) {
    const result = [];
    for (const n of arr) {
        result.push(n * 2);
    }
    return result;
}

// 14. lastElement: returns the last element of an array
function lastElement(arr) {
    if (arr.length === 0) return undefined;
    return arr[arr.length - 1];
}

// 15. foundAtEvenIndex: true if number found at an even index
function foundAtEvenIndex(arr, num) {
    for (let i = 0; i < arr.length; i += 2) {
        if (arr[i] === num) return true;
    }
    return false;
}

// 16. countGreaterThan: counts how many numbers are greater than a given value
function countGreaterThan(arr, value) {
    let count = 0;
    for (const n of arr) {
        if (n > value) count++;
    }
    return count;
}

// 17. sumAtEvenIndexes: sum of numbers at even indexes
function sumAtEvenIndexes(arr) {
    let sum = 0;
    for (let i = 0; i < arr.length; i += 2) {
        sum += arr[i];
    }
    return sum;
}

// 18. isSortedAscending: returns true if array is sorted in ascending order
function isSortedAscending(arr) {
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] < arr[i - 1]) return false;
    }
    return true;
}

// 19. secondLargest: returns the second largest number in an array
function secondLargest(arr) {
    if (arr.length < 2) return undefined;
    let largest = -Infinity;
    let second = -Infinity;
    for (const n of arr) {
        if (n > largest) {
            second = largest;
            largest = n;
        } else if (n > second && n < largest) {
            second = n;
        }
    }
    return second === -Infinity ? undefined : second;
}

// 20. countPositiveEven: number of elements that are both positive and even
function countPositiveEven(arr) {
    let count = 0;
    for (const n of arr) {
        if (n > 0 && n % 2 === 0) count++;
    }
    return count;
}

// 21. countChar: counts how many times a specific character appears in a string
function countChar(str, char) {
    let count = 0;
    for (const c of str) {
        if (c === char) count++;
    }
    return count;
}

// 22. countVowels: returns the number of vowels in a string
function countVowels(str) {
    const vowels = 'aeiouAEIOU';
    let count = 0;
    for (const c of str) {
        if (vowels.includes(c)) count++;
    }
    return count;
}

// 23. reverseString: reverses a string
function reverseString(str) {
    let reversed = '';
    for (let i = str.length - 1; i >= 0; i--) {
        reversed += str[i];
    }
    return reversed;
}

// 24. isPalindrome: checks if string reads the same forwards/backwards
function isPalindrome(str) {
    const rev = reverseString(str);
    return str === rev;
}

// 25. countWords: counts number of words separated by single space
function countWords(str) {
    if (str.length === 0) return 0;
    // trim to avoid leading/trailing spaces affecting count
    const trimmed = str.trim();
    if (trimmed === '') return 0;
    return trimmed.split(' ').length;
}

// export functions if running in Node environment
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        sumArray,
        maxInArray,
        countEvenNumbers,
        indexOfFirstNegative,
        positiveNumbers,
        existsInArray,
        minInArray,
        countOccurrences,
        allGreaterThanTen,
        sumOddNumbers,
        averageArray,
        rangeDifference,
        doubleArray,
        lastElement,
        foundAtEvenIndex,
        countGreaterThan,
        sumAtEvenIndexes,
        isSortedAscending,
        secondLargest,
        countPositiveEven,
        countChar,
        countVowels,
        reverseString,
        isPalindrome,
        countWords,
    };
}
