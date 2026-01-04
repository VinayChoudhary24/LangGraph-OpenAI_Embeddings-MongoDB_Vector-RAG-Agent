### Python Loops - Complete Guide

This document covers comprehensive Python loop concepts including for loops, while loops, loop control statements (break, continue, pass), and practical applications. Topics include: sum calculations, number reversal, Fibonacci series generation, number system conversions (decimal to binary and binary to decimal), multiplication tables, prime number detection, and various mathematical series implementations. Each topic includes problem statements with multiple solution approaches using different loop techniques.

---

### Sum of Even Numbers from 1 to N

**Problem:** Given a number N, print sum of all even numbers from 1 to N.

**Solution 1: Using for loop with range**

```python
N = int(input())
even_sum = 0

# Loop through numbers from 1 to N
for i in range(1, N + 1):
    if i % 2 == 0:
        even_sum += i

# Print the sum of even numbers
print(even_sum)
```

**Solution 2: Using while loop**

```python
N = int(input())

# Initialize variables
i = 1
even_sum = 0

while i <= N:
    if i % 2 == 0:
        even_sum += i
    i += 1

print(even_sum)
```

---

### Loop Control Statements: Break, Continue, and Pass

**Concepts:** Break exits the loop, continue skips to next iteration, pass is a placeholder for future code.

**Example:**

```python
num = 1

while (num <= 10):
    if num == 10:
        print("This is Pass")
        pass  # To be replaced with logic later
    if num == 24:
        break  # Going out of the while loop
    if num % 2 != 0:
        num += 1
        continue  # Going to the while loop again

    print(num)
    num += 1
```

---

### Print Individual Digits in Reverse Order

**Problem:** Print individual numbers of a given number in reverse order.

**Note:** When range values are not clear, prefer while loop.

**Solution:**

```python
N = int(input())
while N > 0:
    rem = N % 10  # It gives us the last digit
    print(rem, end=" ")
    N //= 10  # It eliminates the last digit
```

---

### Generate Reverse of a Number

**Problem:** Write a program to generate the reverse of a given number N. Print the corresponding reverse number.

**Note:** If a number has trailing zeros, then its reverse will not include them. For example, reverse of 10400 will be 401 instead of 00401.

**Solution:**

```python
n = int(input())
reverse = 0
while n > 0:
    rem = n % 10
    reverse = reverse * 10 + rem  # Build the reversed number
    n //= 10
print(reverse)
```

---

### Fibonacci Series - Print All Numbers

**Problem:** Print the Fibonacci series. Take input from user to print how many Fibonacci numbers.

**Solution:**

```python
n = int(input())

second_last_num = 0
last_num = 1

print(second_last_num)
print(last_num)

count = 2  # How many fib numbers we want i.e n

while count <= n:
    next_fib = last_num + second_last_num
    print(next_fib)
    second_last_num = last_num
    last_num = next_fib
    count += 1
```

---

### Fibonacci Series - Print Nth Number

**Problem:** Print the last number (nth) in Fibonacci series. Take input from user to print the nth Fibonacci number.

**Solution:**

```python
n = int(input())

second_last_num = 0
last_num = 1

if n == 1:
    print(second_last_num)
elif n == 2:
    print(last_num)
else:
    count = 3
    while count <= n:
        next_fib = last_num + second_last_num
        second_last_num = last_num
        last_num = next_fib
        count += 1
    print(last_num)
```

---

### Decimal to Binary Conversion

**Problem:** Convert a given decimal number (n) into binary.

**Solution 1: Basic conversion**

```python
n = int(input())
ans = ""

while n > 0:
    if n % 2 == 0:
        # Even
        ans = "0" + ans
    else:
        # Odd
        ans = "1" + ans
    n //= 2
print(ans)
```

**Solution 2: Handle zero value**

```python
n = int(input())
ans = ""

if n == 0:
    print("0")
else:
    while n > 0:
        if n % 2 == 0:
            # Even
            ans = "0" + ans
        else:
            # Odd
            ans = "1" + ans
        n //= 2
    print(ans)
```

---

### Binary to Decimal Conversion

**Problem:** Convert the given binary number to decimal.

**Solution:**

```python
n = int(input())

ans = 0
power_of_2 = 1  # 2 raise to the power 0
while n > 0:
    last_digit = n % 10  # Remainder
    ans += last_digit * power_of_2

    power_of_2 *= 2
    n //= 10  # Eliminate the last digit

print(ans)
```

---

### Print Multiplication Tables

**Problem:** Print multiplication tables from 1 to 20 (each table from 1 to 10).

**Solution 1: Using nested for loops**

```python
for value in range(1, 21):
    for i in range(1, 11):
        print(value * i, end=" ")
    print()
```

**Solution 2: Using nested while loops**

```python
value = 1
while value <= 20:
    i = 1
    while i <= 10:
        print(value * i, end=" ")
        i += 1
    value += 1
    print()
```

---

### Generate Multiplication Tables up to N

**Problem:** Write a Python program that generates multiplication tables for numbers from 1 to a given integer N.

**Solution:**

```python
n = int(input())
for value in range(1, n + 1):
    for i in range(1, 11):
        print(value * i, end=" ")
    print()
```

---

### Sum or Product Based on User Choice

**Problem:** Write a program that asks the user for a number N and a choice C. Give them the possibility to choose between computing the sum and computing the product of all integers in the range 1 to N (both inclusive).

**Conditions:**

- If C is equal to 1, then print the sum
- If C is equal to 2, then print the product
- Any other number, then print -1

**Solution:**

```python
n = int(input())
c = int(input())

# Check user choice
if c == 1:
    total = 0
    for i in range(1, n + 1):
        total += i
    print(total)
elif c == 2:
    product = 1
    for i in range(1, n + 1):
        product *= i
    print(product)
else:
    print(-1)
```

---

### Calculate Power (x^n)

**Problem:** Write a program to find x to the power n (i.e. x^n). Take x and n from the user. Print the answer.

**Note:** For this question, assume that 0 raised to the power of 0 is 1.

**Solution:**

```python
x, n = input().split()
x = int(x)
n = int(n)

# Handle 0^0 as 1 (as per note)
if x == 0 and n == 0:
    print(1)
else:
    result = 1
    for i in range(n):
        result *= x
    print(result)
```

---

### Mathematical Series: 3N + 2 (Excluding Multiples of 4)

**Problem:** Write a program to print the first x terms of the mathematical series 3N + 2 which are not multiples of 4.

**Series definition:** T(N) = 3N + 2, where N is a positive integer starting from 1. Print the first x terms of this series, excluding any term that is a multiple of 4.

**Solution:**

```python
# Take input from the user
x = int(input())

count = 0   # How many valid terms we've printed
n = 1       # Starting value of N

while count < x:
    term = 3 * n + 2
    if term % 4 != 0:
        # Skip multiple of 4
        print(term, end=" ")
        count += 1
    n += 1
```

---

### Fahrenheit to Celsius Conversion Table

**Problem:** Given three values - Start Fahrenheit Value (S), End Fahrenheit value (E) and Step Size (W), convert all Fahrenheit values from Start to End at the gap of W, into their corresponding Celsius values and print the table.

**Hint:** Use type casting

**Solution:**

```python
S = int(input())
E = int(input())
W = int(input())

while S <= E:
    celsius = int((S - 32) * 5 / 9)  # Type casting
    print(f"{S}\t{celsius}")
    S += W
```

---

### Check if Number is Prime or Composite

**Problem:** Determine if a given number N is prime or composite.

**Solution:**

```python
N = int(input())
isPrime = True
i = 2

while i <= N - 1:
    if N % i == 0:
        # This is composite number
        isPrime = False
        break
    i += 1

if isPrime:
    print("This is Prime number")
else:
    print("This is Composite number")
print("While Loop ends")
```

---

### Print All Prime Numbers in Range

**Problem:** Given an integer N, print all the prime numbers that lie in the range 2 to N (both inclusive). Print the prime numbers in different lines.

**Solution:**

```python
n = int(input())

for num in range(2, n + 1):
    isPrime = True
    # Check if num is divisible by any smaller number
    for i in range(2, int(num ** 0.5) + 1):
        if num % i == 0:
            isPrime = False
            break
    if isPrime:
        print(num)
```

---

### Key Concepts Summary

**Loop Types:**

- for loop with range: Best for known iterations
- while loop: Best for unknown iterations or condition-based loops

**Loop Control:**

- break: Exit loop immediately
- continue: Skip current iteration, move to next
- pass: Placeholder for future code

**Common Patterns:**

- Digit extraction: Use modulo (%) to get last digit, integer division (//) to remove it
- Number building: Multiply by 10 and add new digit
- Prime checking: Test divisibility up to square root of number
- Fibonacci: Track last two numbers to generate next
- Base conversion: Use modulo and division repeatedly
