### Time and Space Complexity

## Algorithm Definition

A step-by-step procedure for solving a problem is known as an algorithm.

## Optimization Fundamentals

For overall optimization of applications, check the Time and Space (Memory) Complexity in code. Verify if the outcome can be achieved in fewer steps (Algorithm), increasing the efficiency of the algorithm.

Optimize the code for better speed and less memory.

## Context Switching

The process where multiple processes are executed in an equal way - one process is not completely finished before another begins. When a computer runs a single process until completion, others wait. In context switching, some parts of multiple processes are executed.

A computer can execute 10^8 to 10^9 instructions in 1 second.

## Experimental Analysis

Taking the code (functions, etc.) start time and end time, calculate the delta between them. However, due to changes in delta almost every time because computers follow context switching, experimental analysis is not a standard practice for optimization.

### Example: Checking Execution Time

```python
%%time
print("hello world")
```

Output:

```
hello world
CPU times: total: 0 ns
Wall time: 600 μs
```

### Multi-tasking in CPU

**Question:** How is multi-tasking typically achieved in a CPU?

**Answer:** By time-sharing the CPU among multiple tasks.

## Rate of Growth

The rate of growth for code is the change in time with respect to change in input size. When the input size (user size/data) increases, the time changes.

When optimizing code, check the rate of growth for a code or between different options available to solve/perform the task. The rate of growth should be low for better performance and high scalability.

If the rate of growth is higher for code, it is considered bad code/algorithm. The code will not perform better when the application scales large.

### Asymptotic Notation

Uses the rate of growth to check the efficiency of code/algorithm. Increase the input size and check the change in time taken for execution.

Asymptotic notation is independent of machine configuration.

## Three Cases of Asymptotic Notation

Where n represents instructions:

1. **BEST SPEED CASE (Big Omega Ω):** Takes Ω(1) or Ω(constant). Time taken is independent of change in input size.

2. **AVERAGE SPEED CASE (Big Theta Θ):** Takes Θ(n). Time taken is proportional linearly to change in input size.

3. **WORST SPEED CASE (Big O):** Takes O(n) time for execution. Time taken is proportional linearly to change in input size.

## Calculate Best, Average and Worst Cases

**Question:** If the number of primary operations of an algorithm that takes an array of size n as input are 3n² + 5n, the worst case time complexity of the algorithm will be?

**Answer:** O(n²), because the dominant term in the number of operations 3n² grows faster than the other term 5n, as the input size n increases.

### Sum of N Natural Numbers

**Question:** Check the best, average and worst case for sum of n natural numbers.

## Non-Optimized Solution

```python
def sum_of_natural_num(n):
    result = 0
    for i in range(1, n + 1):
        result += i
    return result

print(sum_of_natural_num(4))
```

**Calculate Instructions:**

- 1 instruction for `result = 0`
- 1 instruction for `return result`
- 1 instruction to assign the i value
- In loop: 1 instruction for checking i in range and 1 instruction to update result and n (number of times loop runs) = 2n + 3

2n + 3 is equal to O(n) because 3 and 2 do not make much difference. So O(n) is the worst case. The best case is also Ω(n) and the average is also Θ(n).

## Optimized Solution

```python
def sum_of_natural_num_optimized(n):
    return ((n) * (n + 1) // 2)

print(sum_of_natural_num_optimized(4))
```

**Calculate Instructions:**

- 1 instruction to assign n
- 1 instruction to assign n+1
- 1 instruction for floor division
- Total instructions/complexity is 3

Here all the cases are constant: O(1), Ω(1), Θ(1)

### Complexity Calculation Examples

## Example One: Single Loop

```python
def f1(n):
    for i in range(0, n):
        print(i)
        # more constant instructions may be
```

**Calculate Instructions:**

- 1 instruction to assign i
- 1 instruction for checking i in range and to print i = 1 + 2n = n (remove lower degree terms)

All cases are same: O(n), Ω(n), Θ(n)

## Example Two: Two Sequential Loops

```python
def f2(n, m):
    ans = 0
    for i in range(0, n):
        ans += i
    for i in range(0, m):
        ans += i * i
    return ans
```

**Calculate Instructions:**

- 1 instruction to assign ans
- 1 instruction to return ans
- 1 instruction to assign the value of i for first loop
- 1 instruction for checking i in range and 1 to update ans and n for first looping = 2n
- 1 instruction to assign the value of i for second loop
- 1 instruction for checking i in range and 1 to update ans and m for second looping = 2m
- Total: 2n + 2m + 4, remove lower degree terms = n + m

All cases are same: O(n + m), Ω(n + m), Θ(n + m)

## Example Three: Nested Loops with Different Variables

```python
def f3(n, m):
    for i in range(0, n):
        for j in range(0, m):
            print(i, j)
```

**Calculate Instructions:**

- 1 instruction to assign i
- 1 instruction to assign j
- 1 instruction for checking i in range and second loop runs m times = n \* m (remove lower degree terms)

All cases are same: O(n _ m), Ω(n _ m), Θ(n \* m)

## Example Four: Nested Loops with Same Variable

```python
def f4(n):
    ans = 0
    for i in range(0, n):
        for j in range(0, n):
            ans += i * j
    return ans
```

**Calculate Instructions:**

- 1 instruction to assign ans
- 1 instruction to assign i
- 1 instruction to assign j
- 1 instruction for checking i in range and second loop runs n times = n \* n (remove lower degree terms)

All cases are same: O(n²), Ω(n²), Θ(n²)

### Constant Inner Loop

**Question:** What will be the time complexity of the following code in terms of 'n'? (Assume k to be a constant value)

```python
for i in range(n):
    for j in range(k):
        print(i + j)
```

**Answer:** O(n), because the outer loop runs n times and the inner loop runs k-1 times for every i. Since k is a constant value, the inner loop time complexity is O(1). Therefore the overall complexity is O(n \* 1) = O(n).

### Logarithmic Time Complexity

### While Loop with Exponential Growth

```python
def f5(n):
    i = 1
    ans = 0
    while i <= n:
        ans += i
        i = i * 2
    return ans
```

**Calculate Instructions:**

- 1 instruction to assign ans
- 1 instruction to assign i
- Loop will not run n times because i is incremented to the power of 2
- The relation between k and n is that 2^k ≤ n as per the while loop last iteration
- 2^k ≤ n
- Take log both sides: log₂(2^k) ≤ log₂(n)
- k·log₂(2) ≤ log₂(n)
- log₂(2) is 1, so k ≤ log₂(n)

All cases are same: O(log n), Ω(log n), Θ(log n)

### Nested Loop with Variable Range

```python
def f6(n):
    ans = 0
    for i in range(0, n):
        for j in range(i, n):
            ans += i * j
    return ans
```

**Calculate Instructions:**

- 1 instruction to assign ans
- 1 instruction to assign i
- 1 instruction to assign j
- First loop runs n times and second loop runs:
  - if i = 0: (0, n)
  - if i = 1: (1, n - 1)
  - if i = 2: (2, n - 2)
- Total: n + (n - 1) + (n - 2) + ... + 3 + 2 + 1
- This expression is n(n + 1) / 2 (sum of natural numbers)
- n²/2 + n/2, n/2 is small compared to n²/2 so we remove it
- n²/2 is almost same as n² so we remove 2

All cases are same: O(n²), Ω(n²), Θ(n²)

### Sequential and Nested Loops

```python
def f7(n):
    for i in range(0, n):
        print(i)
    for i in range(0, n):
        for j in range(i, n):
            print(i * j)
```

**Calculate Instructions:**

- First loop runs n times: n
- Second loop runs n times and third loop runs:
  - if i = 0: (0, n)
  - if i = 1: (1, n - 1)
  - if i = 2: (2, n - 2)
- Total: n + (n - 1) + (n - 2) + ... + 3 + 2 + 1
- This expression is n(n + 1) / 2 (sum of natural numbers)
- n²/2 + n/2, n/2 is small compared to n²/2 so we remove it
- n²/2 is almost same as n² so we remove 2
- Now we have n from first loop and n² from second and third loop: n + n²
- n is small compared to n², so we're left with n²

All cases are same: O(n²), Ω(n²), Θ(n²)

### More Complexity Examples

**Question:** What will be the time complexity of the following code in terms of 'n'?

```python
for i in range(n):
    k = n
    while k > 0:
        k //= 2
```

**Answer:** O(n log n), the outer loop runs n times. For each iteration of outer loop, inner loop runs until k becomes 0 or less than 0. For each iteration of the while loop, k is halved (k //= 2). So the number of iterations for the while loop is proportional to the logarithm (base 2) of n. The total time complexity is proportional to n times the log of n, which is O(n log n).

**Question:** What will be the time complexity of the following code in terms of 'n'?

```python
while n > 0:
    n = n // 4
```

**Answer:** O(log₄ n), the loop divides n by 4 until it becomes 0. This operation is performed log₄(n) times. Therefore the time complexity of the code is O(log₄ n).

### Best to Worst Complexity Chart

| Complexity | Input Size: 10³ | Input Size: 10⁶ | Input Size: 10⁹ |
| ---------- | --------------- | --------------- | --------------- |
| O(1)       | Constant        | Constant        | Constant        |
| O(log n)   | ~10 Ops         | ~20 Ops         | ~30 Ops         |
| O(√n)      | ~30 Ops         | ~10³ Ops        | ~3×10⁵ Ops      |
| **O(n)**   | **10³ Ops**     | **10⁶ Ops**     | **10⁹ Ops**     |
| O(n log n) | ~10⁴ Ops        | ~2×10⁷ Ops      | ~3×10⁸ Ops      |
| O(n²)      | 10⁶ Ops         | 2×10¹² Ops      | 3×10¹⁸ Ops      |
| O(n³)      | 10⁹ Ops         | 2×10¹⁸ Ops      | 3×10²⁷ Ops      |
| O(2ⁿ)      | Very High       | Very High       | Very High       |
| O(n!)      | Very High       | Very High       | Very High       |

### Cubic Time Complexity

**Question:** What will be the time complexity of the following code in terms of 'n'?

```python
def func(n):
    for i in range(n):
        for j in range(n):
            for k in range(n):
                print(i, j, k)
```

**Answer:**

- Outer loop: O(n)
- Middle loop: O(n)
- Innermost loop: O(n)
- Result: O(n) × O(n) × O(n) = O(n³)

**Question:** What will be the time complexity of the following code in terms of 'n'?

```python
def func(n):
    for i in range(n):
        for j in range(n):
            for k in range(n // 2):
                print(i, j, k)
```

**Answer:**

- Outer loop: O(n)
- Middle loop: O(n)
- Innermost loop: O(n // 2), remove lower degree terms: simplifies to O(n)
- Result: O(n) × O(n) × O(n) = O(n³)

### Check Prime Number with optimized solution

**Complexity:** O(√n)

```python
def check_prime(n):
    if n < 2:
        return False

    # only check from 2 to sqrt(n)
    i = 2
    while i * i <= n:  # equivalent to i <= sqrt(n)
        if n % i == 0:
            return False
        i += 1

    return True

print(check_prime(19))
```

**Output:** `True`

### Find Unique Element in an integer array/list (ARR) of size N where N = 2M + 1.

You have been given an integer array/list (ARR) of size N where N = 2M + 1. In the given array/list, M numbers are present twice and one number is present only once. Find and return that unique number.

**Note:** Unique element is always present in the array/list according to the given condition.

**Solution:**

```python
def check_unique(arr):
    ans = 0
    for ele in arr:
        ans ^= ele
    return ans

print(check_unique([1, 4, 7, 1, 3, 7, 4, 3, 9]))
```

**Output:** `9`

### Find Duplicate Number an integer array/list (ARR) of size N which contains numbers from 0 to (N - 2). Each number is present at least once.

You have been given an integer array/list (ARR) of size N which contains numbers from 0 to (N - 2). Each number is present at least once. If N = 5, the array/list contains values ranging from 0 to 3, and among these, there is a single integer value that is present twice. Find and return that duplicate number.

**Note:** Duplicate number is always present in the given array/list.

**Solution:**

```python
def findDuplicate(arr, n):
    expected_sum = (n - 2) * (n - 1) // 2
    actual_sum = sum(arr)
    return actual_sum - expected_sum

print(findDuplicate([0, 1, 2, 3, 1, 4], 6))
```

**Output:** `1`

### Find Missing and Repeating Numbers in an array of N integers where each integer value is between 1 and N. Each integer appears exactly once except for P, which appears exactly twice, and Q, which is missing.

You are given an array of N integers where each integer value is between 1 and N. Each integer appears exactly once except for P, which appears exactly twice, and Q, which is missing. Find P and Q and return them respectively.

# Solution One: Using get() Method

```python
def findMissingRepeatingNumbers(a: [int]) -> [int]:
    # Try to submit your code in O(n) time complexity
    n = len(a)
    freq_map = {}
    for num in a:
        freq_map[num] = freq_map.get(num, 0) + 1

    repeating = None
    missing = None
    for i in range(1, n + 1):
        if i in freq_map:
            if freq_map[i] == 2:
                repeating = i
        else:
            missing = i
    return [repeating, missing]

print(findMissingRepeatingNumbers([1, 2, 3, 2]))
```

**Output:** `[2, 4]`

# Solution Two: Using if-else for Dictionary

```python
def findMissingRepeatingNumbers(a: [int]) -> [int]:
    # Try to submit your code in O(n) time complexity
    n = len(a)
    freq_map = {}
    for num in a:
        if num in freq_map:
            freq_map[num] += 1
        else:
            freq_map[num] = 1

    repeating = None
    missing = None
    for i in range(1, n + 1):
        if i in freq_map:
            if freq_map[i] == 2:
                repeating = i
        else:
            missing = i
    return [repeating, missing]

print(findMissingRepeatingNumbers([1, 2, 3, 2]))
```

**Output:** `[2, 4]`

### Problem: Best Time to Buy and Sell Stock an array of integers 'prices' of size n, where prices[i] is the price of a given stock on the i-th day.

You are given an array of integers 'prices' of size n, where prices[i] is the price of a given stock on the i-th day. You want to maximize the profit by choosing a single day to buy one stock and a different day to sell that stock.

**Note:** You can't sell a stock before you buy one.

**Solution:**

```python
def bestTimeToBuyAndSellStock(prices: [int]) -> int:
    # Try to submit your code in O(n) time complexity
    min_price = float('inf')
    max_profit = 0

    for price in prices:
        if price < min_price:
            min_price = price
        else:
            max_profit = max(max_profit, price - min_price)
    return max_profit

print(bestTimeToBuyAndSellStock([7, 1, 5, 3, 6, 4]))
```

**Output:** `5`
