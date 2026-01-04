### Python Arrays and Lists - Complete Guide

This document covers comprehensive Python arrays and lists operations, methods, and problem-solving techniques. Topics include: array creation using array module, list operations (append, insert, extend, pop, remove, clear), list methods (copy, index, reverse, sort), slicing operations, arithmetic operations on lists, finding maximum/minimum/sum elements, palindrome checking using two-pointer technique, swapping alternate elements, array rearrangement problems, pair sum and triplet sum algorithms, linear search, finding unique and duplicate elements using XOR operations, mathematical formulas for array problems, and two-pointer algorithms for sorted arrays. Each topic demonstrates memory management concepts, in-place modifications, and algorithmic efficiency.

---

### Array Module - Fixed Type Arrays

**Concept:** Arrays from the array module store elements of the same type in contiguous memory locations, making them more memory-efficient than lists.

### Creating Arrays

```python
from array import array as arr

# i - Array of integers
numbers = arr('i', [1, 2, 3])
print(numbers)

# d - Floating point array
doubles = arr('d', [1.2, 3.14, 2.69])
print(doubles)
```

### Loop over Array

```python
for i in range(0, 3):
    print(doubles[i])
```

### Array Type Codes

- 'i': signed integer
- 'd': double (floating point)
- 'f': float
- 'b': signed byte

**Memory:** Arrays store elements in contiguous memory locations.

---

### Lists - Dynamic Arrays

**Concept:** Lists can store mixed data types and are stored in random memory locations with references.

### Creating Lists

```python
# Stored in random way in memory
elements = [1, 'a', 3.14]
print(elements)

print(elements[0])  # Output: 1
print(elements[1])  # Output: 'a'
```

**Key Difference:** Lists are more flexible than arrays but use more memory due to storing type information for each element.

---

### List Operations - Adding Elements

append() - Add at End

**Concept:** Adds a single element to the end of the list.

```python
append_op = [1, 'a', 3.14]
append_op.append(4)
print(append_op)  # [1, 'a', 3.14, 4]
```

**Time Complexity:** O(1) - Constant time

---

insert() - Add at Specific Position

**Concept:** Inserts an element at a specified index position.

```python
insert_op = [1, 'a', 3.14]
insert_op.insert(1, 'inserted')
print(insert_op)  # [1, 'inserted', 'a', 3.14]
```

**Time Complexity:** O(n) - Linear time due to shifting elements

---

extend() - Concatenate Lists

**Concept:** Extends the list by appending all elements from another iterable (concatenation of lists).

```python
append_op = [1, 'a', 3.14]
insert_op = [2, 'b', 4.14]
insert_op.extend([10, 11, 10.99])
print(insert_op)  # [2, 'b', 4.14, 10, 11, 10.99]
append_op.extend(insert_op)
print(append_op)  # [1, 'a', 3.14, 2, 'b', 4.14, 10, 11, 10.99]
```

**Time Complexity:** O(k) where k is the length of the list being added

---

pop() - Remove by Index

**Concept:** Removes and returns element at given index. By default removes last element.

```python
pop_op = [1, 'a', 3.14]
pop_op.pop()
print(pop_op)  # [1, 'a']
pop_op.pop(1)
print(pop_op)  # [1]
```

**Time Complexity:** O(1) for last element, O(n) for other positions

---

remove() - Remove by Value

**Concept:** Removes the first occurrence of the specified element.

```python
remove_op = [1, 'a', 3.14, 1, 2, 'a', 2]
remove_op.remove(1)
print(remove_op)  # ['a', 3.14, 1, 2, 'a', 2]
remove_op.remove('a')
print(remove_op)  # [3.14, 1, 2, 'a', 2]
```

**Important:** Only removes the first occurrence, not all occurrences.

**Time Complexity:** O(n) - Must search for element

---

clear() - Remove All Elements

**Concept:** Removes all elements from the list.

```python
clear_op = [1, 'a', 3.14, 1, 2, 'a', 2]
clear_op.clear()
print(clear_op)  # []
```

**Time Complexity:** O(1)

---

### List Methods - Utility Operations

copy() - Deep Copy

**Concept:** Creates a deep copy of the list. Similar to spread operator in JavaScript.

```python
copy_op = [1, 'a', 3.14, 1, 2, 'a', 2]
deep_copy = copy_op.copy()
copy_op.pop(0)
print(copy_op)     # ['a', 3.14, 1, 2, 'a', 2]
print(deep_copy)   # [1, 'a', 3.14, 1, 2, 'a', 2]
```

**Important:** Changes to original list don't affect the copy.

---

index() - Find Element Position

**Concept:** Returns the index of the first occurrence of the element.

```python
index_op = [1, 'a', 3.14, 1, 2, 'a', 2]
index = index_op.index('a')
print(index)  # 1
```

**Note:** Raises ValueError if element is not found.

---

reverse() - Reverse List In-Place

**Concept:** Reverses the list in-place.

```python
reverse_op = [1, 'a', 3.14, 1, 2, 'a', 2]
reverse_op.reverse()
print(reverse_op)  # [2, 'a', 2, 1, 3.14, 'a', 1]
```

**Time Complexity:** O(n)

---

sort() - Sort List In-Place

**Concept:** Sorts the list in ascending order in-place.

```python
sort_op = [1, 0, 37, 1, 2, 9, 2]
sort_op.sort()
print(sort_op)  # [0, 1, 1, 2, 2, 9, 37]
```

**Note:** Only works with comparable elements (all numbers or all strings).

**Time Complexity:** O(n log n)

---

### Arithmetic Operations on Lists

Multiplication - Repeat Elements

```python
mul_op = [1]
new_mul = mul_op * 3
print(mul_op)    # [1]
print(new_mul)   # [1, 1, 1]
```

---

Addition - Concatenation

```python
add_op = [1, 4]
ano_add_op = [3, 8]
print(add_op + ano_add_op)  # [1, 4, 3, 8]
```

---

### List Slicing Operations

Basic Slicing

**Syntax:** `list[start:end]` returns elements from index start to end-1

```python
slice_arr = [1, 2, 5, 7, 2, 9]
# [i:j] --> returns from [i, i+1, ..., j-1]
slice_op = slice_arr[1:len(slice_arr) - 1]
print(slice_op)  # [2, 5, 7, 2]
```

---

Reverse Slicing

**Syntax:** `list[::-1]` reverses the entire list

```python
slice_rev_arr = [1, 2, 5, 7, 2, 9]
slice_rev_op = slice_arr[::-1]
print(slice_rev_op)  # [9, 2, 7, 5, 2, 1]
```

**Note:** This creates a new list; doesn't modify original.

---

### Finding Maximum Element

**Problem:** Find the maximum element in a list.

**Solution:**

```python
# map in Python does not return an array, we need to convert it using list
all_marks = list(map(int, input().split(" ")))  # Taking list of integers as input

# Assign the first value
max_marks = all_marks[0]

for marks in all_marks:
    max_marks = max(marks, max_marks)
print(max_marks)
```

**Algorithm:**

1. Initialize max with first element
2. Compare each element with current max
3. Update max if larger element found

**Time Complexity:** O(n)

---

### Finding Minimum Element

**Problem:** Find the minimum element in a list.

**Solution:**

```python
def minimum_element(arr, n):
    # Initialize minimum with the first element
    minimum = arr[0]

    # Traverse through the array
    for i in range(1, n):
        # Compare and update minimum
        minimum = min(minimum, arr[i])

    return minimum

arr = list(map(int, input().split(" ")))
n = len(arr)
print(minimum_element(arr, n))
```

**Algorithm:**

1. Initialize min with first element
2. Compare each element with current min
3. Update min if smaller element found

**Time Complexity:** O(n)

---

### Sum of All Elements

**Problem:** Calculate sum of all elements in a list.

**Solution:**

```python
# Read input as specified in the question
arr = list(map(int, input().split()))
n = len(arr)

# Calculate the sum of all elements
total = sum(arr)

# Print the output
print(total)
```

**Built-in Function:** Python's `sum()` function efficiently calculates total.

**Time Complexity:** O(n)

---

### Check Palindrome Array - Using reverse()

**Problem:** Check if an array is a palindrome (reads same forwards and backwards).

**Solution:**

```python
def check_palindrome(arr):
    rev = arr.copy()
    rev.reverse()
    return arr == rev

print(check_palindrome([1, 2, 2, 1]))  # True
```

**Algorithm:**

1. Create copy of array
2. Reverse the copy
3. Compare original with reversed

**Time Complexity:** O(n)
**Space Complexity:** O(n) - Creates copy

---

### Check Palindrome Array - Two Pointers

**Problem:** Check if an array is a palindrome using two-pointer technique.

**Solution:**

```python
def check_palindrome_pointer(arr):
    lo = 0
    hi = len(arr) - 1
    while lo <= hi:
        if arr[lo] != arr[hi]:
            return False
        lo += 1
        hi -= 1
    return True

print(check_palindrome_pointer([1, 2, 3, 1]))  # False
```

**Algorithm:**

1. Initialize left pointer at start, right pointer at end
2. Compare elements at both pointers
3. Move pointers toward center
4. Return False if mismatch found

**Time Complexity:** O(n)
**Space Complexity:** O(1) - No extra space

---

### Swap Alternate Elements

**Problem:** Swap every pair of alternate elements in the array.

**Pattern for array [1, 2, 3, 4, 5]:** Result is [2, 1, 4, 3, 5]

**Solution:**

```python
def swapAlternate(arr, n):
    # Iterate through the array with step of 2
    # Swap elements at positions i and i+1
    for i in range(0, n-1, 2):
        # Swap arr[i] and arr[i+1]
        arr[i], arr[i+1] = arr[i+1], arr[i]
```

**Complete Solution with Input Handling:**

```python
def swapAlternate(arr, n):
    for i in range(0, n-1, 2):
        arr[i], arr[i+1] = arr[i+1], arr[i]

# Main code to handle input/output
t = int(input())  # Number of test cases

for _ in range(t):
    n = int(input())  # Size of array
    arr = list(map(int, input().split()))  # Read array elements

    swapAlternate(arr, n)  # Call the function

    # Print the modified array
    print(*arr)
```

**Input Handling Explanation:**

1. `t = int(input())` - Reads number of test cases
2. `for _ in range(t):` - Loop through each test case
3. `n = int(input())` - Reads array size
4. `arr = list(map(int, input().split()))` - Converts space-separated input to integer list
5. `print(*arr)` - Unpacks and prints array elements separated by space

**Time Complexity:** O(n)
**Space Complexity:** O(1) - In-place modification

---

### Arrange Numbers - Even Before Odd

**Problem:** Rearrange array so all even numbers come before odd numbers.

**Solution:**

```python
def arrange_numbers(arr):
    first_odd_ptr = 0
    for i in range(len(arr)):
        if arr[i] % 2 == 0:
            arr[i], arr[first_odd_ptr] = arr[first_odd_ptr], arr[i]
            first_odd_ptr += 1

    print(arr)

arr = [1, 3, 9, 2, 7, 8, 2, 6]
```

**Algorithm:**

1. Use pointer to track first odd position
2. When even number found, swap with first odd position
3. Move pointer forward

**Time Complexity:** O(n)
**Space Complexity:** O(1) - In-place

---

### Sort Binary Array (0s and 1s)

**Problem:** Sort an array containing only 0s and 1s in a single scan without extra space.

**Solution 1:**

```python
def sort_numbers(arr):
    first_odd_ptr = 0
    for i in range(len(arr)):
        if arr[i] == 0:
            arr[i], arr[first_odd_ptr] = arr[first_odd_ptr], arr[i]
            first_odd_ptr += 1

    print(arr)

arr = [1, 0, 1, 1, 0, 1, 1, 0]
sort_numbers(arr)
```

**Solution 2: With Size Parameter**

```python
def sort_numbers(arr, n):
    first_odd_ptr = 0
    for i in range(n):
        if arr[i] == 0:
            arr[i], arr[first_odd_ptr] = arr[first_odd_ptr], arr[i]
            first_odd_ptr += 1

    print(arr)

arr = [1, 0, 1, 1, 0, 1, 1, 0]
sort_numbers(arr, len(arr))
```

**Algorithm:** Same as even-odd arrangement but checks for 0 instead of even numbers.

**Time Complexity:** O(n)
**Space Complexity:** O(1)

---

### Pair Sum - Find Pairs with Given Sum

**Problem:** Find number of pairs in array that sum to a given value X.

**Solution:**

```python
def pair_sum(arr, x):
    tot = 0
    for i in range(len(arr)):
        left = arr[i]
        expected = x - arr[i]  # The difference, e.g., 7 - 1 = 6 (looking for 6)
        for j in range(i + 1, len(arr)):
            if arr[j] == expected:
                tot += 1
    return tot

pair_sum([1, 3, 6, 2, 5, 4, 3, 2, 4], 7)
```

**Algorithm:**

1. For each element, calculate expected pair value
2. Search for expected value in remaining array
3. Count valid pairs

**Time Complexity:** O(n²) - Nested loops
**Space Complexity:** O(1)

---

### Triplet Sum - Brute Force Approach

**Problem:** Find number of triplets in array that sum to X.

**Note:** Array can contain duplicate elements.

**Solution:**

```python
def findTriplet(arr, n, x):
    count = 0
    for i in range(n):
        for j in range(i + 1, n):
            for k in range(j + 1, n):
                if arr[i] + arr[j] + arr[k] == x:
                    count += 1
    return count

arr = [1, 2, 3, 4, 5, 6]
findTriplet(arr, len(arr), 10)
```

**Algorithm:**

1. Use three nested loops
2. Check all possible triplet combinations
3. Count matching triplets

**Time Complexity:** O(n³)
**Space Complexity:** O(1)

---

### Triplet Sum - Two Pointers Approach

**Problem:** Find number of triplets efficiently using sorting and two-pointers.

**Solution:**

```python
def findTriplet(arr, n, x):
    # 1. Sort the array
    arr.sort()

    num_triplets = 0

    # 2. Fix the first element, arr[i]
    # Iterate up to n-2 to leave room for at least two other elements
    for i in range(n - 2):
        # The remaining two numbers must sum to this target
        target_pair_sum = x - arr[i]

        # 3. Use two-pointers (left and right) for the rest of the array
        left = i + 1
        right = n - 1

        while left < right:
            current_sum = arr[left] + arr[right]

            if current_sum == target_pair_sum:
                # Found a pair (arr[left], arr[right]) that works with arr[i]
                # Now handle duplicates

                element_at_left = arr[left]
                element_at_right = arr[right]

                if element_at_left == element_at_right:
                    # Case 1: Both elements are same (e.g., [..., 4, 4, 4, 4, ...])
                    # All elements between left and right are identical
                    elements_count = right - left + 1

                    # Choose 2 from this block: (elements_count * (elements_count - 1)) / 2
                    num_triplets += (elements_count * (elements_count - 1)) // 2

                    # Done with this 'i'
                    break

                else:
                    # Case 2: Elements are different (e.g., [..., 2, 2, ..., 5, 5, 5, ...])

                    # Count identical elements from left
                    temp_left_index = left
                    while left < right and arr[left] == element_at_left:
                        left += 1
                    count_from_left = left - temp_left_index

                    # Count identical elements from right
                    temp_right_index = right
                    while right >= left and arr[right] == element_at_right:
                        right -= 1
                    count_from_right = temp_right_index - right

                    # Total pairs is product of counts
                    # e.g., two 2s and three 5s make 2*3 = 6 pairs
                    num_triplets += (count_from_left * count_from_right)

            elif current_sum < target_pair_sum:
                # Sum too small, need larger number
                left += 1

            else:  # current_sum > target_pair_sum
                # Sum too big, need smaller number
                right -= 1

    return num_triplets

arr = [1, 2, 3, 4, 5, 6]
findTriplet(arr, len(arr), 10)
```

**Algorithm:**

1. Sort the array first
2. Fix first element, use two-pointers for remaining
3. Handle duplicates by counting occurrences
4. Use combination formula for identical elements

**Time Complexity:** O(n²) after O(n log n) sorting
**Space Complexity:** O(1) if sorting in-place

---

### Linear Search

**Problem:** Search for integer X in array using linear search. Return index of first occurrence, or -1 if not found.

**Concept:** Linear search sequentially checks each element until match is found or entire array is searched.

**Solution:**

```python
def linearSearch(arr, n, val):
    for i in range(n):
        if arr[i] == val:
            return i
    return -1

arr = [2, 4, 1, 3, 6, 4]
n = len(arr)
val = 4

print(linearSearch(arr, n, val))  # Output: 1
```

**Time Complexity:** O(n)
**Space Complexity:** O(1)

---

### Find Unique Element Using XOR

**Problem:** Array of size 2M+1 where M numbers appear twice and one appears once. Find the unique number.

**Note:** Unique element is always present.

**Solution:**

```python
def findUnique(arr, n):
    unique = 0
    for num in arr:
        """
        XOR properties:
        - x ^ x = 0 (duplicate numbers cancel out)
        - x ^ 0 = x (unique number remains)
        - XOR is commutative and associative
        """
        unique ^= num   # XOR each element
    return unique

arr = [2, 3, 1, 6, 3, 6, 2]
n = len(arr)
print(findUnique(arr, n))  # Output: 1
```

**Algorithm:**

1. Initialize result to 0
2. XOR all elements together
3. Duplicate pairs cancel out (x ^ x = 0)
4. Unique element remains (x ^ 0 = x)

**Time Complexity:** O(n)
**Space Complexity:** O(1)

**XOR Properties:**

- a ^ a = 0
- a ^ 0 = a
- Commutative: a ^ b = b ^ a
- Associative: (a ^ b) ^ c = a ^ (b ^ c)

---

### Find Duplicate Number - Mathematical Formula

**Problem:** Array of size N contains numbers from 0 to N-2, with one number appearing twice. Find the duplicate.

**Note:** Duplicate is always present.

**Solution 1: Sum Formula**

```python
def duplicateNumber(arr, size):
    expected_sum = ((size - 2) * (size - 1)) // 2
    actual_sum = sum(arr)
    return actual_sum - expected_sum

arr = [0, 2, 1, 3, 1]
print(duplicateNumber(arr, len(arr)))  # Output: 1
```

**Algorithm:**

1. Calculate expected sum: 0 + 1 + 2 + ... + (N-2) using formula n\*(n+1)/2
2. Calculate actual sum of array
3. Difference is the duplicate number

**Time Complexity:** O(n)
**Space Complexity:** O(1)

---

**Solution 2: XOR Approach**

```python
def duplicateNumber(arr, size):
    ans = 0
    # XOR all indices from 0 to size-2
    for i in range(size - 1):
        ans ^= i
    # XOR all array elements
    for num in arr:
        ans ^= num
    return ans

arr = [0, 2, 1, 3, 1]
print(duplicateNumber(arr, len(arr)))  # Output: 1
```

**Algorithm:**

1. XOR all numbers from 0 to N-2
2. XOR all array elements
3. All unique numbers cancel out
4. Duplicate appears three times total: once in range, twice in array
5. Result is the duplicate (appears odd number of times)

**Time Complexity:** O(n)
**Space Complexity:** O(1)

---

### Find Second Largest Element

**Problem:** Find and return the second largest element in array.

**Solution:**

```python
def secondLargestElement(arr, n):
    # If array has fewer than 2 elements, no second largest exists
    if n < 2:
        return -1

    # Initialize to negative infinity so any real number is greater
    first = second = float('-inf')

    for num in arr:
        if num > first:
            second = first
            first = num
        elif num > second and num != first:
            second = num

    # If second is still -inf, no distinct second largest exists
    return -1 if second == float('-inf') else second

arr = [2, 13, 4, 1, 3, 6, 28]
print(secondLargestElement(arr, len(arr)))  # Output: 13
```

**Algorithm:**

1. Initialize first and second to -infinity
2. Track largest and second largest in single pass
3. When new largest found, move old largest to second
4. Update second if element is between first and second
5. Return -1 if no valid second largest exists

**Edge Cases:**

- Array with less than 2 elements
- All elements are equal
- Only one unique value

**Time Complexity:** O(n)
**Space Complexity:** O(1)

---

### Arrange Array in Specific Order

**Problem:** Populate array with integers 1 to N in order: 1, 3, 5, ..., 6, 4, 2 (odd numbers first ascending, then even numbers descending).

**Pattern:** For N=7: [1, 3, 5, 7, 6, 4, 2]

**Solution:**

```python
def arrange(arr, n):
    start = 0          # pointer for beginning
    end = n - 1        # pointer for end
    num = 1            # number to place

    while start <= end:
        # Fill odd numbers from start
        if num % 2 != 0:
            arr[start] = num
            start += 1
        # Fill even numbers from end
        else:
            arr[end] = num
            end -= 1
        num += 1
    return arr

array = [2, 13, 4, 1, 3, 6, 28]
print(arrange(array, len(array)))
```

**Algorithm:**

1. Use two pointers: start (beginning) and end
2. Iterate through numbers 1 to N
3. Place odd numbers at start pointer, move forward
4. Place even numbers at end pointer, move backward
5. Continue until pointers meet

**Time Complexity:** O(n)
**Space Complexity:** O(1) - In-place modification

---

### Key Array and List Concepts Summary

**Memory Management:**

- Arrays: Contiguous memory, fixed type
- Lists: Dynamic memory, mixed types

**Common Operations Time Complexity:**

- Access by index: O(1)
- Search (linear): O(n)
- Insert/Delete at end: O(1)
- Insert/Delete at middle: O(n)
- Sort: O(n log n)

**Two-Pointer Technique:**

- Used for: Palindrome checking, pair finding, array rearrangement
- Benefits: O(1) space complexity, efficient for sorted arrays
- Pattern: Start from both ends, move toward center

**XOR Technique:**

- Finding unique element: x ^ x = 0, x ^ 0 = x
- Finding duplicate: XOR all expected and actual values
- Benefits: O(1) space, elegant solution for specific problems

**Mathematical Formulas:**

- Sum of first n numbers: n \* (n + 1) / 2
- Combination formula: n \* (n - 1) / 2 for choosing 2 from n identical elements

**Common Patterns:**

1. **Single Pass Algorithms:** Track max/min/sum while iterating
2. **Two-Pass Algorithms:** First pass for calculation, second for operation
3. **In-Place Modifications:** Swap elements without extra space
4. **Counting Technique:** Use pointers to track positions
5. **Sort + Two Pointers:** Efficient for sum problems

**Problem-Solving Strategies:**

1. Identify if array needs sorting
2. Determine if extra space is allowed
3. Look for mathematical properties (XOR, sum formulas)
4. Consider two-pointer technique for sorted arrays
5. Use hash maps for O(1) lookup when space allowed
6. In-place modifications save space but modify original

**Input Handling Patterns:**

- `list(map(int, input().split()))` - Convert space-separated input to integer list
- `print(*arr)` - Unpack list for space-separated output
- Test cases: Loop with `for _ in range(t)`
