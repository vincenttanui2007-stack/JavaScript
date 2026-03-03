// arithmetic = - * / %
// comparison = ===  >< <= >=
console.log( 20 >= 20 );
   // logical AND or OR
   // assingment operators  = += -= *=
   
   // TASK
   /**
    * Explain different variable naming rule
    * Discuss different variable naming conventions
    * What are keywords in a programming language and give examples in javascript
    * What is the difference between == and === in javascript
    * What does the modulus operator do in arithmetics
   */ 
  /**
   * 1. Variable Naming Rules
Variable naming rules define how you can name variables in programming languages. While specifics can vary by language, common rules include:

Start with a letter, underscore (_), or dollar sign ($) (in languages like JavaScript). Variables cannot start with a digit.
Subsequent characters can be letters, digits, underscores, or dollar signs.
No spaces or special characters (like @, #, %, etc.) allowed.
Case-sensitive: myVar and myvar are different variables in most languages.
Cannot use reserved keywords (like if, for, while, etc.).
Length: Usually no strict limit, but very long names are discouraged for readability.
Example of valid variable names in JavaScript:

userName
_count
$total
age2
Invalid examples:

2ndPlace (starts with digit)
user name (contains space)
var (reserved keyword)
2. Different Variable Naming Conventions
Naming conventions are stylistic guidelines to improve code readability and maintainability. Common conventions include:

camelCase: First word lowercase, subsequent words capitalized.
Example: userName, totalAmount
Common in JavaScript, Java, and many other languages.

PascalCase: Every word starts with a capital letter.
Example: UserName, TotalAmount
Often used for class names in languages like C#, Java.

snake_case: Words separated by underscores, all lowercase.
Example: user_name, total_amount
Common in Python, Ruby, and sometimes in constants.

kebab-case: Words separated by hyphens.
Example: user-name, total-amount
Mostly used in URLs, CSS class names, not valid for variable names in most languages.

UPPERCASE_SNAKE_CASE: All uppercase letters with underscores, often used for constants.
Example: MAX_VALUE, DEFAULT_TIMEOUT

3. Keywords in a Programming Language and Examples in JavaScript
Keywords are reserved words that have special meaning in a programming language. They cannot be used as variable names or identifiers because they are part of the language syntax.

Examples of JavaScript keywords include:

var, let, const — for variable declarations
if, else — conditional statements
for, while, do — loops
function — function declaration
return — return statement
break, continue — loop control
switch, case, default — switch statement
try, catch, finally — error handling
class, extends, super — classes and inheritance
new — create new objects
this — current object context
null, true, false — literals
These keywords are integral to the language syntax and cannot be redefined.

4. Difference Between == and === in JavaScript
== (Equality Operator):
Compares two values for equality after performing type coercion if necessary. It converts the operands to the same type before comparison.
Example:

5 == '5'  // true, because '5' is coerced to number 5
null == undefined  // true
=== (Strict Equality Operator):
Compares both value and type without type coercion. Both must be exactly the same type and value to return true.
Example:

5 === '5'  // false, different types (number vs string)
null === undefined  // false, different types
5 === 5  // true
Summary: Use === to avoid unexpected results due to type coercion and ensure strict comparison.

5. What Does the Modulus Operator Do in Arithmetic?
The modulus operator (%) returns the remainder after division of one number by another.

Syntax:

a % b
It divides a by b and returns the remainder.
Example:
10 % 3  // 1, because 10 divided by 3 is 3 with remainder 1
15 % 5  // 0, because 15 is exactly divisible by 5
7 % 4   // 3, remainder after dividing 7 by 4
Use cases:

Checking if a number is even or odd (num % 2 === 0 means even).
Cycling through indices in circular buffers or arrays.
Implementing wrap-around logic.
   */