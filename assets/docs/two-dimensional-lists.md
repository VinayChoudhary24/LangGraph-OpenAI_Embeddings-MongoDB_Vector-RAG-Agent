### Python 2D Lists

## Description

This document covers comprehensive Python 2D lists (two-dimensional arrays) concepts, operations, and advanced algorithms. Topics include: 2D list structure and chess board analogy, accessing and updating elements, list comprehension for code reduction (single and nested), creating 2D lists from input (regular and jagged), printing 2D list elements in various formats, join function usage, row-wise and column-wise sum calculations, finding largest row/column sums, wave pattern printing (sine wave traversal), and spiral matrix printing algorithm. Each topic demonstrates nested loops, list comprehension syntax, boundary management in 2D traversals, and algorithmic problem-solving with matrices including traversal patterns and sum computations.

---

## 2D Lists Fundamentals

**Concept:** Two-dimensional lists are like a chess board - a grid with rows and columns.

**Example: 4x4 2D List**

```python
# This is a 4x4 2D List
li = [[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12], [13, 14, 15, 16]]
```

**Structure:**

```
Row 0: [1,  2,  3,  4]
Row 1: [5,  6,  7,  8]
Row 2: [9,  10, 11, 12]
Row 3: [13, 14, 15, 16]
```

---

## Accessing Elements

**Syntax:** `list[row_index][column_index]`

```python
li[2][3]  # Output: 12
```

**Explanation:** Access element at row 2, column 3 (0-indexed).

---

## Updating Elements

```python
li[2][3] = 20
print(li)
# Output: [[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 20], [13, 14, 15, 16]]
```

**Note:** 2D lists are mutable - elements can be modified in place.

---

## List Comprehension - Code Reduction

**Purpose:** Reduce multiple lines of code into a single, concise expression.

# Example 1: Filter Even Numbers and Square

**Traditional Approach:**

```python
li = [1, 2, 3, 4]
li_even_square = []
for ele in li:
    if ele % 2 == 0:
        li_even_square.append(ele**2)

print(li_even_square)  # Output: [4, 16]
```

**Using List Comprehension:**

```python
li_even_square = [ele**3 for ele in li if ele % 2 == 0]
print(li_even_square)  # Output: [8, 64]
```

**Syntax:** `[expression for item in iterable if condition]`

---

# Example 2: Multiple Conditions

**Traditional Approach:**

```python
li = [1, 2, 3, 4, 5, 6, 7, 8, 9]
li_new = []
for ele in li:
    if ele % 2 == 0:
        if ele % 3 == 0:
            li_new.append(ele)

print(li_new)  # Output: [6]
```

**Using List Comprehension:**

```python
li_new = [ele for ele in li if ele % 2 == 0 if ele % 3 == 0]
print(li_new)  # Output: [6]
```

**Note:** Multiple `if` conditions can be chained.

---

# Example 3: Nested Loops - Common Elements

**Traditional Approach:**

```python
li_1 = [1, 2, 3, 4]
li_2 = [3, 4, 5, 6]
li_common = []
for ele in li_1:
    for ele2 in li_2:
        if ele == ele2:
            li_common.append(ele)

print(li_common)  # Output: [3, 4]
```

**Using List Comprehension:**

```python
li_inter = [ele for ele in li_1 for ele2 in li_2 if ele == ele2]
print(li_inter)  # Output: [3, 4]
```

**Syntax:** `[expression for item1 in iterable1 for item2 in iterable2 if condition]`

---

# Example 4: Conditional Expression (if-else)

**Traditional Approach:**

```python
li_com_squ = [1, 2, 3, 4]
li_new2 = []
for ele in li_com_squ:
    if ele % 2 == 0:
        li_new2.append(ele**2)
    else:
        li_new2.append(ele)

print(li_new2)  # Output: [1, 4, 3, 16]
```

**Using List Comprehension:**

```python
li_com_squ_new = [ele**2 if ele % 2 == 0 else ele for ele in li_com_squ]
print(li_com_squ_new)  # Output: [1, 4, 3, 16]
```

**Syntax:** `[expression_if_true if condition else expression_if_false for item in iterable]`

**Important:** When using if-else, the condition comes BEFORE the for loop.

---

# Example 5: String to List of Characters

```python
name = "vinay"
li_name = [ele for ele in name]
print(li_name)  # Output: ['v', 'i', 'n', 'a', 'y']
```

---

# Example 6: 2D List from Strings

```python
li_names = ["Vinay", "John", "James"]
li_names_2d_List = [[s for s in ele] for ele in li_names]
print(li_names_2d_List)
# Output: [['V', 'i', 'n', 'a', 'y'], ['J', 'o', 'h', 'n'], ['J', 'a', 'm', 'e', 's']]
```

**Syntax:** Nested list comprehension - outer creates list of lists, inner processes each string.

---

### List Comprehension Practice Examples

# Example 1: Range with Square

```python
li = [ele**2 for ele in range(5)]
print(li)
# Output: [0, 1, 4, 9, 16]
```

---

# Example 2: Range with Condition

```python
li = [ele**2 for ele in range(10) if ele % 3 == 0]
print(li)
# Output: [0, 9, 36, 81]
```

---

# Example 3: 2D List with Nested Comprehension

```python
li = [[i*j for j in range(4)] for i in range(3)]
print(li)
# Output: [[0, 0, 0, 0], [0, 1, 2, 3], [0, 2, 4, 6]]
```

**Explanation:** Creates multiplication table - outer loop for rows (i), inner loop for columns (j).

---

### Creating 2D Lists from Input

# Method 1: Regular 2D List (Fixed Columns)

```python
str = input().split()
n, m = int(str[0]), int(str[1])
li_input_2d_list = [[int(j) for j in input().split()] for i in range(n)]

# Input:
# 3 4
# 1 2 3 4
# 5 6 7 8
# 9 10 11 12

print(li_input_2d_list)
# Output: [[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12]]
```

**Explanation:**

1. First line: read n (rows) and m (columns)
2. Next n lines: read m integers per line
3. Nested comprehension creates 2D list

---

# Method 2: Jagged 2D List (Variable Columns)

```python
n = int(input())
li_input_Jagged_2d_list = [[int(j) for j in input().split()] for i in range(n)]

# Input:
# 3
# 1 2 3
# 4 5 6 7
# 8

print(li_input_Jagged_2d_list)
# Output: [[1, 2, 3], [4, 5, 6, 7], [8]]
```

**Note:** Jagged lists have different number of columns per row.

---

# Method 3: All Elements in One Line (After Dimensions)

```python
str = input().split()
n, m = int(str[0]), int(str[1])
b = input().split()
li_arr = [[int(b[m*i + j]) for j in range(m)] for i in range(n)]

# Input:
# 3 4
# 1 2 3 4 5 6 7 8 9 10 11 12

print(li_arr)
# Output: [[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12]]
```

**Formula:** `b[m*i + j]` converts 1D index to 2D position.

- Element at row i, column j is at index: m\*i + j in 1D array

---

# Method 4: Everything in One Line

```python
str = input().split()
n, m = int(str[0]), int(str[1])
b = str[2:]
li_arr_new = [[int(b[m*i + j]) for j in range(m)] for i in range(n)]

# Input:
# 3 4 1 2 3 4 5 6 7 8 9 10 11 12

print(li_arr_new)
# Output: [[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12]]
```

**Note:** `str[2:]` extracts all elements after first two (dimensions).

---

# Printing 2D List Elements

# Method 1: Regular 2D List with Fixed Dimensions

```python
li_print = [[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12]]
n = 3
m = 4
for i in range(n):
    for j in range(m):
        print(li_print[i][j], end=" ")
    print()

# Output:
# 1 2 3 4
# 5 6 7 8
# 9 10 11 12
```

**Pattern:** Nested loops - outer for rows, inner for columns.

---

# Method 2: Jagged 2D List (Variable Columns)

```python
li_print_jagged = [[1, 2, 3, 4], [5, 6], [9, 10, 11]]
for row in li_print_jagged:
    for ele in row:
        print(ele, end=" ")
    print()

# Output:
# 1 2 3 4
# 5 6
# 9 10 11
```

**Note:** Iterate directly over rows and elements - handles variable column counts.

---

### Join concatenates elements with a separator string.

**Concept:** Join concatenates elements with a separator string.

## Example 1: Join String Characters

```python
"ab".join("cdef")
# Output: 'cabdabeabf'
```

**Explanation:** Inserts "ab" between each character of "cdef".

---

## Example 2: Join List Elements

```python
"ab".join(['1', '2', '3', '4'])
# Output: '1ab2ab3ab4'
```

---

### Using Join for 2D List Printing

```python
li_join_new = [[1, 2, 3, 4], [5, 6], [9, 10, 11]]
for row in li_join_new:
    output = " ".join([str(ele) for ele in row])
    print(output)

# Output:
# 1 2 3 4
# 5 6
# 9 10 11
```

**Algorithm:**

1. Iterate through each row
2. Convert each element to string
3. Join elements with space separator
4. Print the joined string

---

### For a given 2D array, find and print the sum of each row in a single line, separated by spaces.

**Problem:** For a given 2D array, find and print the sum of each row in a single line, separated by spaces.

**Solution:**

```python
def rowWiseSum(mat, nRows, mCols):
    # Iterate through each row
    for row in mat:
        # Calculate sum of current row
        row_sum = sum(row)
        # Print the sum followed by a space (no newline)
        print(row_sum, end=" ")

str = input().split()
n, m = int(str[0]), int(str[1])
li_input_2d_list = [[int(j) for j in input().split()] for i in range(n)]
rowWiseSum(li_input_2d_list, n, m)

# Input:
# 3 4
# 1 2 3 4
# 5 6
# 7 8 9

# Output: 10 11 24
```

**Algorithm:**

1. Iterate through each row
2. Use `sum()` to calculate row total
3. Print sum with space separator

**Time Complexity:** O(n × m)
**Space Complexity:** O(1)

---

## Find Largest Column Sum

**Problem:** Find the column with the largest sum and return both the sum and column index.

**Solution 1: Using Index-Based Access**

```python
def lar_col_sum(li):
    n = len(li)
    m = len(li[0])

    max_sum = -1
    max_col_ind = -1
    for j in range(m):
        sum = 0
        for i in range(n):
            sum += li[i][j]
            if sum > max_sum:
                max_sum = sum
                max_col_ind = j
    return max_sum, max_col_ind

li_large = [[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12]]
lar_sum, lar_col_ind = lar_col_sum(li_large)
print(lar_sum, lar_col_ind)  # Output: 24 3
```

**Algorithm:**

1. Outer loop iterates through columns (j)
2. Inner loop iterates through rows (i)
3. Sum elements in current column: `li[i][j]`
4. Track maximum sum and corresponding column index

---

**Solution 2: Using Row Iteration**

```python
def lar_col_sum2(li):
    n = len(li)
    m = len(li[0])

    max_sum = -1
    max_col_ind = -1
    for j in range(m):
        sum = 0
        for ele in li:
            sum += ele[j]
            if sum > max_sum:
                max_sum = sum
                max_col_ind = j
    return max_sum, max_col_ind

li_large = [[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12]]
lar_sum, lar_col_ind = lar_col_sum2(li_large)
print(lar_sum, lar_col_ind)  # Output: 24 3
```

**Note:** Iterates directly over rows, accessing column j from each row.

**Time Complexity:** O(n × m)
**Space Complexity:** O(1)

---

### Column-First Traversal Example

**Problem:** What will be the output?

```python
li = [[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12]]
for j in range(4):
    for ele in li:
        print(ele[j], end=" ")
```

**Output:** `1 5 9 2 6 10 3 7 11 4 8 12`

**Explanation:**

- Outer loop iterates through columns (j = 0, 1, 2, 3)
- Inner loop iterates through rows
- Prints column 0, then column 1, then column 2, then column 3

---

### Find the row or column with the largest sum.

**Problem:** Find the row or column with the largest sum.

**Rules:**

- If multiple rows/columns have same sum, choose the one that comes first
- If a row and column have same largest sum, choose the row

**Solution:**

```python
def findLargest(arr, nRows, mCols):
    MIN_VALUE = -2147483648
    max_sum = MIN_VALUE
    result = ""

    if nRows == 0 or mCols == 0:
        print("row 0 -2147483648")
        return

    # Calculate sum for each row
    for i in range(nRows):
        row_sum = sum(arr[i])
        if row_sum > max_sum:
            max_sum = row_sum
            result = "row " + str(i) + " " + str(max_sum)

    # Calculate sum for each column
    for j in range(mCols):
        col_sum = sum(arr[i][j] for i in range(nRows))
        if col_sum > max_sum:  # Strictly greater to prefer rows
            max_sum = col_sum
            result = "col " + str(j) + " " + str(max_sum)

    print(result)

lar_input = input().split()
n, m = int(lar_input[0]), int(lar_input[1])
li_input_2d_list = [[int(j) for j in input().split()] for i in range(n)]
findLargest(li_input_2d_list, n, m)

# Input:
# 3 4
# 1 2 3 4
# 5 6 7 8
# 9 10 11 12

# Output: row 2 42
```

**Algorithm:**

1. Initialize max_sum to minimum integer value
2. Calculate row sums first, update max if larger found
3. Calculate column sums, update only if strictly greater (to prefer rows)
4. Return formatted result string

**Time Complexity:** O(n × m)
**Space Complexity:** O(1)

---

### Print 2D array in sine wave order - first column top to bottom, next column bottom to top, alternating.

**Problem:** Print 2D array in sine wave order - first column top to bottom, next column bottom to top, alternating.

**Example:**

```
Matrix:
1  2  3  4
5  6  7  8
9  10 11 12

Wave Order: 1 5 9 10 6 2 3 7 11 12 8 4
```

**Solution:**

```python
def wavePrint(mat, nRows, mCols):
    # Iterate through each column
    for col in range(mCols):
        # If column index is even, print top to bottom
        if col % 2 == 0:
            for row in range(nRows):
                print(mat[row][col], end=" ")
        # If column index is odd, print bottom to top
        else:
            for row in range(nRows - 1, -1, -1):
                print(mat[row][col], end=" ")

wave_input = input().split()
n, m = int(wave_input[0]), int(wave_input[1])
li_wave_input_2d_list = [[int(j) for j in input().split()] for i in range(n)]
wavePrint(li_wave_input_2d_list, n, m)

# Input:
# 3 4
# 1 2 3 4
# 5 6 7 8
# 9 10 11 12

# Output: 1 5 9 10 6 2 3 7 11 12 8 4
```

**Algorithm:**

1. Iterate through columns
2. For even column index: traverse top to bottom
3. For odd column index: traverse bottom to top
4. Print each element with space

**Time Complexity:** O(n × m)
**Space Complexity:** O(1)

**Pattern Visualization:**

```
↓  ↑  ↓  ↑
1  2  3  4
5  6  7  8
9  10 11 12
```

---

### Print 2D array in spiral order.

**Problem:** Print 2D array in spiral order.

**Order:**

1. First row (left to right)
2. Last column (top to bottom)
3. Last row (right to left)
4. First column (bottom to top)
5. Repeat for inner layers

**Example:**

```
Matrix:
1  2  3  4
5  6  7  8
9  10 11 12
13 14 15 16

Spiral: 1 2 3 4 8 12 16 15 14 13 9 5 6 7 11 10
```

**Solution:**

```python
def spiralPrint(mat, nRows, mCols):
    # Define boundaries
    top = 0
    bottom = nRows - 1
    left = 0
    right = mCols - 1

    while top <= bottom and left <= right:
        # Print top row (left to right)
        for col in range(left, right + 1):
            print(mat[top][col], end=" ")
        top += 1

        # Print right column (top to bottom)
        for row in range(top, bottom + 1):
            print(mat[row][right], end=" ")
        right -= 1

        # Print bottom row (right to left) - if still valid
        if top <= bottom:
            for col in range(right, left - 1, -1):
                print(mat[bottom][col], end=" ")
            bottom -= 1

        # Print left column (bottom to top) - if still valid
        if left <= right:
            for row in range(bottom, top - 1, -1):
                print(mat[row][left], end=" ")
            left += 1

spiral_input = input().split()
n, m = int(spiral_input[0]), int(spiral_input[1])
li_spiral_input_2d_list = [[int(j) for j in input().split()] for i in range(n)]
spiralPrint(li_spiral_input_2d_list, n, m)

# Input:
# 4 4
# 1 2 3 4
# 5 6 7 8
# 9 10 11 12
# 13 14 15 16

# Output: 1 2 3 4 8 12 16 15 14 13 9 5 6 7 11 10
```

**Algorithm:**

1. Initialize four boundaries: top, bottom, left, right
2. While boundaries don't cross:
   - Print top row, move top boundary down
   - Print right column, move right boundary left
   - Print bottom row (if valid), move bottom boundary up
   - Print left column (if valid), move left boundary right
3. Continue spiraling inward until all elements printed

**Boundary Management:**

- `top <= bottom` - Ensures we have rows to process
- `left <= right` - Ensures we have columns to process
- Checks prevent printing same row/column twice

**Time Complexity:** O(n × m)
**Space Complexity:** O(1)

**Pattern Visualization:**

```
→  →  →  →
↓        ↓
↓        ↓
←  ←  ←  ←
```

---

### Key 2D List Concepts Summary

**Structure:**

- 2D lists are lists of lists
- Accessed using double indexing: `list[row][col]`
- Like a chess board or matrix structure

**List Comprehension Syntax:**

- Basic: `[expression for item in iterable if condition]`
- Nested: `[[inner_expr for j in range(m)] for i in range(n)]`
- Conditional: `[expr_if_true if condition else expr_if_false for item in iterable]`
- Multiple conditions: Chain multiple `if` statements
- Multiple loops: `[expr for i in iter1 for j in iter2]`

**Input Methods:**

1. **Line by line:** Read dimensions, then each row separately
2. **Jagged lists:** Read n, then variable-length rows
3. **Single line after dimensions:** Convert 1D to 2D using formula `m*i + j`
4. **Everything in one line:** Parse dimensions and data from same input

**Printing Techniques:**

1. **Nested loops:** Traditional row-by-row printing
2. **Direct iteration:** For jagged lists
3. **Join method:** Convert elements to strings and join

**Traversal Patterns:**

1. **Row-wise (Normal):**

   ```python
   for i in range(n):
       for j in range(m):
           process(mat[i][j])
   ```

2. **Column-wise:**

   ```python
   for j in range(m):
       for i in range(n):
           process(mat[i][j])
   ```

3. **Wave Pattern:**

   - Even columns: top to bottom
   - Odd columns: bottom to top

4. **Spiral Pattern:**
   - Use four boundaries
   - Print outer layer, shrink boundaries
   - Continue spiraling inward

**Common Algorithms:**

1. **Sum Calculations:**

   - Row sum: `sum(row)` for each row
   - Column sum: `sum(mat[i][j] for i in range(n))` for each column

2. **Finding Maximum:**

   - Track max value and position
   - Compare all candidates
   - Handle tie-breaking rules

3. **Boundary Management:**
   - Track top, bottom, left, right
   - Update boundaries as you traverse
   - Check validity before accessing

**Time Complexity:**

- Most operations: O(n × m) where n is rows, m is columns
- Single element access: O(1)
- Row sum: O(m)
- Column sum: O(n)

**Space Complexity:**

- Input storage: O(n × m)
- Most algorithms: O(1) additional space
- List comprehension: O(result_size)

**Best Practices:**

1. Use list comprehension for concise code
2. Handle jagged lists by iterating directly
3. Be careful with boundary conditions in spiral/wave prints
4. Use meaningful variable names (rows, cols, not just i, j)
5. Check for empty matrix before processing
6. Use `len(matrix)` for rows, `len(matrix[0])` for columns

**Problem-Solving Strategies:**

1. **Identify traversal pattern:** Row-wise, column-wise, diagonal, spiral, etc.
2. **Boundary management:** Track and update boundaries correctly
3. **Index calculations:** For 1D to 2D conversions use `m*i + j`
4. **Edge cases:** Empty matrix, single row/column, non-square matrices
5. **Direction changes:** Use modulo or alternating logic for wave patterns
6. **Nested structures:** Use nested list comprehension for creation and processing
