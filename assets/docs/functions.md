### Python Functions - Complete Guide

This document covers Python function implementations for common mathematical and computational problems. Topics include: palindrome number verification, Armstrong number checking, factorial calculation, prime and composite number detection, Fibonacci sequence membership testing, greatest common divisor (GCD) calculation using Euclidean algorithm, and temperature conversion. Each function demonstrates parameter passing, return values, helper function usage, and algorithmic problem-solving techniques including digit manipulation, number theory, and mathematical operations.

---

### Palindrome Number Verification

**Problem:** You are given a number 'n'. Return "true" if the given number is a palindrome or "false" otherwise.

**Note:** You don't need to print anything, it has already been taken care of, just complete the given function. "true" will be printed if the returned value is "true" and "false" otherwise.

**Concept:** A palindrome number reads the same forwards and backwards (e.g., 121, 1331).

**Solution:**

```python
def palindromeNumber(n: int) -> bool:
    original_num = n
    reverse = 0
    while n > 0:
        last_digit = n % 10
        reverse = reverse * 10 + last_digit
        n //= 10
    return original_num == reverse

result = palindromeNumber(1234)
print(result)
```

**Algorithm:**

1. Store original number
2. Extract digits from right to left using modulo
3. Build reversed number by multiplying by 10 and adding digit
4. Compare original with reversed number

---

### Armstrong Number Checker

**Problem:** Check if a given number is an Armstrong number (also called narcissistic number).

**Concept:** An Armstrong number is a number that equals the sum of its own digits each raised to the power of the number of digits. For example, 153 = 1³ + 5³ + 3³ = 1 + 125 + 27 = 153.

**Solution:**

```python
def digit_count(n):
    result = 0
    while n > 0:
        result += 1
        n = n // 10
    return result

def check_armstrong_number(num):
    count = digit_count(num)
    sum_of_digits = 0
    original_num = num
    while num > 0:
        last_digit = num % 10
        sum_of_digits += last_digit ** count
        num = num // 10
    return sum_of_digits == original_num

check_armstrong_number(153)
```

**Algorithm:**

1. Count total digits in the number (helper function)
2. Extract each digit
3. Raise each digit to the power of digit count
4. Sum all powered digits
5. Compare sum with original number

**Helper Function:** `digit_count(n)` - Returns the number of digits in n

---

### Factorial Calculation

**Problem:** Given an integer n, find and return the factorial of the given integer.

**Notes:**

- The factorial of a whole number 'n' is defined as the product of that number with every whole number less than or equal to 'n' till 1.
- For example, the factorial of 4 is 4 × 3 × 2 × 1, which equals 24.

**Solution:**

```python
def factorial(n: int) -> int:
    fact = 1
    i = 1
    while i <= n:
        fact *= i
        i += 1
    return fact

n = int(input())
factorial(n)
```

**Algorithm:**

1. Initialize factorial result to 1
2. Multiply by each number from 1 to n
3. Return the accumulated product

**Mathematical Notation:** n! = n × (n-1) × (n-2) × ... × 2 × 1

---

### Print Composite Numbers

**Problem:** Write a function named print_composite that prints if there are any composite numbers up to a given number, n.

**Concept:** Composite numbers are positive integers greater than 1 that have more than two positive divisors. In other words, a composite number has factors other than 1 and itself.

**Solution:**

```python
def is_prime(n):
    if n <= 1:
        return False
    i = 2
    while i * i <= n:
        if n % i == 0:
            return False
        i += 1
    return True


def print_composite(n):
    i = 2
    while i <= n:
        if not is_prime(i):
            print(i)
        i += 1
```

**Algorithm:**

1. Helper function `is_prime(n)` checks if a number is prime
   - Numbers <= 1 are not prime
   - Check divisibility from 2 to √n
   - If divisible by any number, it's not prime
2. Main function iterates from 2 to n
3. Print numbers that are not prime (composite numbers)

**Optimization:** Checking up to √n is sufficient because if n has a factor greater than √n, it must also have a corresponding factor less than √n.

---

### Fibonacci Sequence Membership Test

**Problem:** Create a function that determines whether a given number N belongs to the Fibonacci sequence. If N is found in the Fibonacci sequence, the function should return true; otherwise, it should return false.

**Concept:** Fibonacci sequence: 0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89...

**Solution:**

```python
def checkMember(n):
    if n < 0:
        return False
    second_last_num = 0
    last_num = 1
    while second_last_num <= n:
        if second_last_num == n:
            return True
        new_num = second_last_num + last_num
        second_last_num = last_num
        last_num = new_num
    return False

checkMember(5)
```

**Algorithm:**

1. Handle negative numbers (not in Fibonacci sequence)
2. Initialize with first two Fibonacci numbers (0, 1)
3. Generate Fibonacci numbers until exceeding n
4. Check if any generated number equals n
5. Return True if found, False otherwise

**Edge Cases:**

- Negative numbers return False
- 0 and 1 are both in the sequence

---

### Greatest Common Divisor (GCD)

**Problem:** Given two numbers, x and y, calculate and return their GCD.

**Concept:** GCD stands for "Greatest Common Divisor." It refers to the largest positive integer that divides two or more numbers without leaving a remainder.

**Solution:**

```python
def find_GCD(a, b):
    while b != 0:
        a, b = b, a % b
    return a

find_GCD(48, 18)
```

**Algorithm:** Uses Euclidean Algorithm

1. Repeatedly replace larger number with remainder of division
2. Continue until remainder becomes 0
3. The last non-zero value is the GCD

**Example:** GCD(48, 18)

- 48 % 18 = 12 → GCD(18, 12)
- 18 % 12 = 6 → GCD(12, 6)
- 12 % 6 = 0 → GCD(6, 0)
- Result: 6

**Time Complexity:** O(log(min(a, b)))

---

### Fahrenheit to Celsius Conversion Table

**Problem:** Given three values - Start Fahrenheit Value (S), End Fahrenheit value (E) and Step Size (W), you need to convert all Fahrenheit values from Start to End at the gap of W, into their corresponding Celsius values and print the table.

**Note:** You don't have to write the main function or take input. It has already been taken care of and you need to just print the integer value. Just write the code that prints Fahrenheit to Celsius table in the function itself.

**Formula:** C = (F - 32) × 5/9

**Solution:**

```python
def printTable(start, end, step):
    while start <= end:
        celsius = int((start - 32) * 5 / 9)  # Convert F → C and take integer part
        print(start, celsius)
        start += step


# Inputs (already given in the problem)
s = int(input())
e = int(input())
step = int(input())

printTable(s, e, step)
```

**Algorithm:**

1. Loop from start to end with given step size
2. Apply conversion formula for each Fahrenheit value
3. Use int() to get integer part of Celsius value
4. Print both Fahrenheit and Celsius values
5. Increment by step size

**Type Casting:** The int() function truncates decimal values to get integer Celsius values.

---

### Key Function Concepts Summary

**Function Components:**

- **Function Definition:** `def function_name(parameters):`
- **Parameters:** Input values passed to function
- **Return Statement:** Sends result back to caller
- **Function Call:** Executing the function with arguments

**Common Patterns:**

1. **Helper Functions:** Breaking complex problems into smaller functions

   - Example: `digit_count()` helps `check_armstrong_number()`
   - Example: `is_prime()` helps `print_composite()`

2. **Boolean Returns:** Functions returning True/False for verification

   - Palindrome checking
   - Prime number checking
   - Fibonacci membership testing

3. **Digit Manipulation:**

   - Extract last digit: `n % 10`
   - Remove last digit: `n //= 10`
   - Build number: `result = result * 10 + digit`

4. **Algorithmic Techniques:**

   - **Euclidean Algorithm:** For GCD calculation
   - **Iterative Generation:** For Fibonacci sequence
   - **Prime Testing:** Check divisibility up to √n
   - **Mathematical Formulas:** For conversions and calculations

5. **Function Best Practices:**
   - Use descriptive function names
   - Single responsibility principle (one function, one task)
   - Return values instead of printing (when possible)
   - Handle edge cases (negative numbers, zero, etc.)

**Problem-Solving Approach:**

1. Understand the problem requirements
2. Identify if helper functions are needed
3. Determine input parameters and return type
4. Plan the algorithm step by step
5. Handle edge cases and special conditions
6. Test with example inputs

**Mathematical Concepts Covered:**

- Number theory (palindromes, Armstrong numbers)
- Factorial computation
- Prime and composite numbers
- Fibonacci sequence
- GCD using Euclidean algorithm
- Unit conversion and formula application
