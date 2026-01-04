### Python Stacks

## Description

This document covers advanced Python practice problems demonstrating various algorithmic techniques and problem-solving patterns. Topics include: 2D array pattern printing with decreasing repetitions, finding minimum length words in strings with tie-breaking rules, leader element detection in arrays using right-to-left traversal with maximum tracking, and the "Write as you speak" (Look-and-Say) sequence generation algorithm involving character counting and grouping. Each problem demonstrates practical applications of loops, list manipulation, string processing, array traversal optimization, pattern recognition, and iterative sequence generation with state management.

---

### Print 2D Array Pattern with Decreasing Repetitions, print the 0th row n times, 1st row (n-1) times, and so on.

**Problem:** Given a 2D integer array with n rows and m columns, print the 0th row n times, 1st row (n-1) times, and so on. The (n-1)th row will be printed 1 time.

**Example:**

```
Input:
3 3
1 2 3
4 5 6
7 8 9

Output:
1 2 3
1 2 3
1 2 3
4 5 6
4 5 6
7 8 9
```

**Solution:**

```python
def print_pattern(arr):
    if len(arr) == 0:
        return

    n = len(arr)

    for i in range(n):
        repeat = n - i

        for _ in range(repeat):
            print(*arr[i])

n, m = map(int, input().split(" "))
arr = [list(map(int, input().split(" "))) for _ in range(n)]
print_pattern(arr)
```

**Algorithm:**

1. Get number of rows (n)
2. For each row at index i, calculate repetitions: n - i
3. Print the row that many times
4. First row (i=0): prints n times
5. Second row (i=1): prints n-1 times
6. Last row (i=n-1): prints 1 time

**Pattern Analysis:**

- Row 0: repeated n times (3 times)
- Row 1: repeated n-1 times (2 times)
- Row 2: repeated n-2 times (1 time)

**Formula:** Repetitions for row i = n - i

**Time Complexity:** O(n × m × n) = O(n² × m)

- Outer loop: n iterations
- Inner loop: varies from n to 1
- Printing row: m elements

**Space Complexity:** O(n × m) for storing the array

**Key Techniques:**

- Nested loops for repetition control
- `print(*arr[i])` unpacks list for space-separated output
- Pattern decreases linearly with row index

---

### Find the word with Minimum Length in a string

**Problem:** Given a string S (that can contain multiple words), find the word with minimum length. If multiple words have the same length, return the first minimum length word. Words are separated by single space.

**Example:**

```
Input: "this is the example"
Output: "is"
```

**Solution:**

```python
def check_min_word(sen):
    words_arr = sen.split(" ")

    min_word = words_arr[0]

    for w in words_arr:
        if len(w) < len(min_word):
            min_word = w

    return min_word

n = input()
check_min_word_res = check_min_word(n)
print(check_min_word_res)
```

**Algorithm:**

1. Split string into words using space delimiter
2. Initialize min_word with first word
3. Iterate through all words
4. Update min_word if current word is shorter
5. Return first minimum length word (due to < not <=)

**Key Point - Tie Breaking:**

- Uses `<` (strictly less than) not `<=`
- This ensures first occurrence wins when multiple words have same length

**Example Trace:**

```
Input: "this is the example"
Words: ["this", "is", "the", "example"]
Lengths: [4, 2, 3, 7]

Iteration:
- Start: min_word = "this" (length 4)
- "is" (length 2 < 4): min_word = "is"
- "the" (length 3 < 2): no update (false)
- "example" (length 7 < 2): no update (false)
- Result: "is"
```

**Time Complexity:** O(n + m) where n is string length, m is number of words
**Space Complexity:** O(m) for storing words array

**Alternative Approach Using min():**

```python
words = sentence.split()
min_word = min(words, key=len)
```

---

### Find Leader Elements in Array

**Problem:** An array element A[i] is called a Leader if all elements following it (to its right) are less than or equal to A[i]. Find and print all leaders in the same order they appear.

**Example:**

```
Input: [1, 2, 17, 5, 6, 7, 4]
Output: 17 7 4
```

**Explanation:**

- 17 is leader: all elements to right (5,6,7,4) ≤ 17
- 7 is leader: all elements to right (4) ≤ 7
- 4 is leader: last element is always leader

**Solution:**

```python
def print_leader(arr):
    if len(arr) == 0:
        return

    n = len(arr)
    leaders = []

    max_from_right = arr[-1]
    leaders.append(max_from_right)

    # Traverse from second last to first
    for i in range(n-2, -1, -1):
        if arr[i] >= max_from_right:
            leaders.append(arr[i])
            max_from_right = arr[i]

    # Leaders are stored in reverse order, so reverse them again
    leaders.reverse()

    print(*leaders)

arr = list(map(int, input().split(" ")))
print_leader(arr)
```

**Algorithm:**

1. Last element is always a leader
2. Traverse array from right to left (second last to first)
3. Track maximum element seen so far from right
4. If current element >= max_from_right, it's a leader
5. Update max_from_right when leader found
6. Reverse leaders list to restore original order

**Why Traverse Right to Left:**

- Efficiently tracks maximum from right side
- Avoids nested loop comparison
- O(n) time instead of O(n²)

**Example Trace:**

```
Array: [1, 2, 17, 5, 6, 7, 4]
Index:  0  1   2  3  4  5  6

Right to left traversal:
i=6: arr[6]=4, max_from_right=4, leaders=[4]
i=5: arr[5]=7 >= 4, leaders=[4,7], max_from_right=7
i=4: arr[4]=6 < 7, skip
i=3: arr[3]=5 < 7, skip
i=2: arr[2]=17 >= 7, leaders=[4,7,17], max_from_right=17
i=1: arr[1]=2 < 17, skip
i=0: arr[0]=1 < 17, skip

After reverse: leaders=[17,7,4]
```

**Time Complexity:** O(n)

- Single traversal: O(n)
- Reverse operation: O(k) where k is number of leaders

**Space Complexity:** O(k) where k is number of leaders

**Key Optimization:**

- Right-to-left traversal with max tracking
- Avoids checking all elements to the right for each element
- Reduces from O(n²) brute force to O(n)

---

### Write as You Speak (Look-and-Say Sequence)

**Problem:** Generate the Nth term of the "Write as you speak" sequence where each term describes the previous term by counting consecutive digits.

**Sequence Pattern:**

```
Iteration 1: "1"
    Starting with one

Iteration 2: "11"
    Speak "1" as "one 1" → write "11"

Iteration 3: "21"
    Speak "11" as "two 1" → write "21"

Iteration 4: "1211"
    Speak "21" as "one 2, one 1" → write "1211"

Iteration 5: "111221"
    Speak "1211" as "one 1, one 2, two 1" → write "111221"

Iteration 6: "312211"
    Speak "111221" as "three 1, two 2, one 1" → write "312211"
```

**Solution:**

```python
def writeAsYouSpeak(n):
    """
    Generates the Nth term of the 'Write as you speak' (Look-and-Say) sequence.

    Args:
        n (int): The iteration number (1-based).

    Returns:
        str: The sequence string for the Nth iteration.
    """
    # Base case: The first term is always "1"
    if n == 1:
        return "1"

    # Start with the first term
    current_term = "1"

    # Iterate from 2 up to n to generate subsequent terms
    for _ in range(n - 1):
        next_term = []
        count = 1

        # Traverse the current string
        for i in range(len(current_term)):
            # If we are at the last character OR the next character is different
            if i == len(current_term) - 1 or current_term[i] != current_term[i+1]:
                # Append the count and the digit to the list
                next_term.append(str(count))
                next_term.append(current_term[i])
                # Reset count for the next group of digits
                count = 1
            else:
                # If the next character is the same, increase the count
                count += 1

        # Join the list to form the string for this iteration
        current_term = "".join(next_term)

    return current_term

n = int(input())
print(writeAsYouSpeak(n))
```

**Input/Output Example:**

```
Input: 4
Output: 1211
```

**Algorithm:**

1. **Base case:** If n=1, return "1"
2. **Initialization:** Start with current_term = "1"
3. **Iteration:** Repeat (n-1) times:
   - Initialize empty next_term list and count=1
   - Traverse current_term character by character
   - **Group consecutive same digits:**
     - If at last character OR next character is different:
       - Append count and current digit to next_term
       - Reset count to 1
     - Else (next character is same):
       - Increment count
   - Join next_term to form string
   - Update current_term
4. **Return:** Final current_term

**Detailed Trace for n=4:**

**Iteration 1:** current_term = "1"

```
Generate next term from "1":
- i=0: char='1', last position
- Append count=1, digit='1'
- next_term = ['1', '1']
- current_term = "11"
```

**Iteration 2:** current_term = "11"

```
Generate next term from "11":
- i=0: char='1', next char='1' (same), count=2
- i=1: char='1', last position
- Append count=2, digit='1'
- next_term = ['2', '1']
- current_term = "21"
```

**Iteration 3:** current_term = "21"

```
Generate next term from "21":
- i=0: char='2', next char='1' (different)
- Append count=1, digit='2'
- next_term = ['1', '2']
- i=1: char='1', last position
- Append count=1, digit='1'
- next_term = ['1', '2', '1', '1']
- current_term = "1211"
```

**Result:** "1211"

**Key Concepts:**

1. **Run-Length Encoding:** Count consecutive occurrences
2. **State Management:** Track current character and count
3. **Boundary Conditions:** Handle last character specially
4. **String Building:** Use list for efficiency, join at end

**Pattern Recognition:**

- Each term describes the previous term
- Format: [count][digit][count][digit]...
- Consecutive same digits are grouped

**Time Complexity:** O(n × L) where L is average length of terms

- Outer loop: n-1 iterations
- Inner loop: L characters per term
- Term length grows with each iteration

**Space Complexity:** O(L) for storing current and next terms

**Alternative Implementation Using itertools.groupby:**

```python
from itertools import groupby

def writeAsYouSpeak(n):
    if n == 1:
        return "1"

    current = "1"
    for _ in range(n - 1):
        next_term = []
        for digit, group in groupby(current):
            count = len(list(group))
            next_term.append(str(count) + digit)
        current = "".join(next_term)

    return current
```

**Common Mistakes to Avoid:**

1. Forgetting to reset count after appending
2. Not handling last character correctly
3. Comparing with wrong index (i+1 out of bounds)
4. Using string concatenation instead of list (slower)

---

### Key Problem-Solving Patterns Summary

# Pattern 1: Decreasing Repetition Pattern

**Characteristics:**

- Repetition count decreases with index
- Formula-based repetition: f(i) = n - i
- Nested loops for pattern generation

**Use Cases:**

- Triangle patterns
- Decreasing sequences
- Pyramid structures

**Template:**

```python
for i in range(n):
    repeat = n - i  # or other formula
    for _ in range(repeat):
        # print or process
```

---

# Pattern 2: Minimum/Maximum with Tie-Breaking

**Characteristics:**

- Find extreme value (min/max)
- Tie-breaking rule: first occurrence wins
- Use `<` not `<=` for minimum
- Use `>` not `>=` for maximum

**Template:**

```python
result = arr[0]
for item in arr:
    if item < result:  # strictly less for first occurrence
        result = item
```

---

# Pattern 3: Leader/Peak Detection

**Characteristics:**

- Element compared with elements to its right/left
- Optimization: track max from one direction
- Right-to-left traversal for right comparison
- Left-to-right traversal for left comparison

**Key Optimization:**

- Avoid nested loops O(n²)
- Use single pass with tracking O(n)

**Template:**

```python
leaders = []
max_from_right = arr[-1]
leaders.append(max_from_right)

for i in range(n-2, -1, -1):
    if arr[i] >= max_from_right:
        leaders.append(arr[i])
        max_from_right = arr[i]

leaders.reverse()  # restore original order
```

---

# Pattern 4: Sequence Generation with State

**Characteristics:**

- Each term depends on previous term
- Iterative generation (not recursive for efficiency)
- State management between iterations
- Pattern recognition (run-length encoding)

**Template:**

```python
current_state = initial_value
for _ in range(n - 1):
    next_state = transform(current_state)
    current_state = next_state
return current_state
```

---

### Common Algorithmic Techniques

**1. Run-Length Encoding:**

- Count consecutive occurrences
- Used in: Look-and-Say sequence, compression
- Pattern: group similar adjacent elements

**2. Right-to-Left Traversal:**

- Efficient for right-side comparisons
- Used in: leader detection, next greater element
- Avoids nested loops

**3. List Building vs String Concatenation:**

- String concatenation: O(n²) in loop
- List append + join: O(n)
- Always use list for multiple concatenations

**4. Tie-Breaking in Comparisons:**

- First occurrence: use `<` or `>`
- Last occurrence: use `<=` or `>=`
- Order matters for deterministic results

---

### Time Complexity Optimizations

**Problem:** Leaders in Array

- Brute Force: O(n²) - check all right elements for each element
- Optimized: O(n) - track max from right in single pass

**Problem:** Look-and-Say Sequence

- Naive: O(n × L²) - string concatenation in loop
- Optimized: O(n × L) - list append and single join

**Problem:** Minimum Word

- Brute Force: O(n × m²) - compare all pairs
- Optimized: O(n) - single pass with tracking

---

### Edge Cases to Consider

**Empty Input:**

```python
if len(arr) == 0:
    return
```

**Single Element:**

- Always handle specially if needed
- Last element in leader problem
- Base case in sequence generation

**Boundary Conditions:**

- First element
- Last element
- Out of bounds access (i+1, i-1)

**Tie-Breaking:**

- Multiple minimums/maximums
- Same length words
- Define clear rules

---

### Best Practices

**Input Handling:**

1. Read input as specified
2. Parse correctly (split, map, int conversion)
3. Handle list comprehension for 2D arrays

**Output Formatting:**

1. Use `print(*arr)` for space-separated output
2. Handle newlines correctly
3. Follow exact format requirements

**Algorithm Design:**

1. Start with brute force understanding
2. Identify optimization opportunities
3. Use appropriate data structures
4. Consider time-space tradeoffs

**Code Quality:**

1. Clear variable names
2. Comments for complex logic
3. Docstrings for functions
4. Handle edge cases explicitly

---

### Problem-Solving Strategy

**Step 1: Understand**

- Read problem carefully
- Identify input/output format
- Note constraints and edge cases
- Understand examples

**Step 2: Plan**

- Identify pattern or technique
- Choose appropriate algorithm
- Consider time/space complexity
- Plan for edge cases

**Step 3: Implement**

- Start with simple approach
- Optimize if needed
- Test with examples
- Handle edge cases

**Step 4: Verify**

- Trace through examples
- Test edge cases
- Check boundary conditions
- Validate output format
