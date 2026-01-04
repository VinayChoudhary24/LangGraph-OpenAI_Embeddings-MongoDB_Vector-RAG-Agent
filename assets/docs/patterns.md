### Python Patterns - Complete Guide

This document covers comprehensive Python pattern printing using nested loops. Topics include: rectangular patterns with stars and numbers, triangular patterns (right-angled and isosceles), inverted triangles, mirror patterns with spaces, character patterns using ASCII conversions, diamond patterns, and advanced patterns with mixed elements. Each pattern demonstrates the use of nested while loops, understanding row-column relationships, space management, and pattern symmetry. The guide covers pattern variables (N for size, i for rows, j for columns), printing stars, numbers, and characters in various arrangements.

---

## Pattern Fundamentals

**Key Variables:**

- N: The number of pattern rows/size
- i: The row counter
- j: The column counter
- Need to identify: What to print (\*, number, character, etc.)

---

### Basic Square Pattern - Stars

**Problem:** Print a square pattern of stars.

**Pattern for N = 4:**

```
****
****
****
****
```

**Solution:**

```python
n = int(input())
i = 1  # Rows
# First loop is for printing rows
while i <= n:
    j = 1  # Columns
    # Second loop is for printing columns
    while j <= n:
        print("*", end=" ")
        j += 1
    print()
    i += 1
```

---

### Square Pattern - Same Number

**Problem:** Print a square pattern where each position contains the input number N.

**Pattern for N = 4:**

```
4444
4444
4444
4444
```

**Solution:**

```python
n = int(input())
i = 1
# First loop is for printing rows
while i <= n:
    j = 1
    # Second loop is for printing columns
    while j <= n:
        print(str(n), end="")
        j += 1
    print()
    i += 1
```

---

### Square Pattern - Row Numbers

**Problem:** Print a square pattern where each row contains the row number repeated.

**Pattern for N = 4:**

```
1111
2222
3333
4444
```

**Note:** Here i = 4 and j = 4, all positions in same row are identical, so print i.

**Solution:**

```python
n = int(input())
i = 1
# First loop is for printing rows
while i <= n:
    j = 1
    # Second loop is for printing columns
    while j <= n:
        print(i, end="")
        j += 1
    print()
    i += 1
```

---

### Square Pattern - Column Numbers

**Problem:** Print a square pattern where each column contains its column number.

**Pattern for N = 4:**

```
1234
1234
1234
1234
```

**Note:** Here i = 4 and j = 4, all rows have same column values, so print j.

**Solution:**

```python
n = int(input())
i = 1
# First loop is for printing rows
while i <= n:
    j = 1
    # Second loop is for printing columns
    while j <= n:
        print(j, end="")
        j += 1
    print()
    i += 1
```

---

### Square Pattern - Reverse Column Numbers

**Problem:** Print a square pattern with numbers decreasing from N to 1 in each row.

**Pattern for N = 4:**

```
4321
4321
4321
4321
```

**Note:** Here i = 4 and j = 4, rows start with n and decrease as j increases, so print n - j + 1.

**Solution:**

```python
n = int(input())
i = 1
# First loop is for printing rows
while i <= n:
    j = 1
    # Second loop is for printing columns
    while j <= n:
        print(n - j + 1, end="")
        j += 1
    print()
    i += 1
```

---

### Right-Angled Triangle - Sequential Columns

**Problem:** Print a right-angled triangle where each row has increasing columns starting from 1.

**Pattern for N = 4:**

```
1
12
123
1234
```

**Note:** Here i = 4, first row has 1 column, second has 2, etc. Print column value j.

**Solution:**

```python
n = int(input())
i = 1
# First loop is for printing rows
while i <= n:
    j = 1
    # Second loop is for printing columns
    while j <= i:
        print(j, end="")
        j += 1
    print()
    i += 1
```

---

### Right-Angled Triangle - Starting from Row Number

**Problem:** Print a right-angled triangle where each row starts with the row number and increments.

**Pattern for N = 4:**

```
1
23
345
4567
```

**Note:** Here i = 4, each row starts with i and increments by 1.

**Solution 1: Using additional variable**

```python
n = int(input())
i = 1
# First loop is for printing rows
while i <= n:
    j = 1
    p = i
    # Second loop is for printing columns
    while j <= i:
        print(p, end="")
        j += 1
        p += 1
    print()
    i += 1
```

**Solution 2: Using formula**

```python
n = int(input())
i = 1
# First loop is for printing rows
while i <= n:
    j = 1
    # Second loop is for printing columns
    while j <= i:
        print(i + j - 1, end="")
        j += 1
    print()
    i += 1
```

---

### Right-Angled Triangle - Continuous Counting

**Problem:** Print a right-angled triangle with continuous counting across rows.

**Pattern for N = 4:**

```
1
23
456
78910
```

**Note:** Here i = 4, the first row starts with 1 and keeps incrementing across all rows.

**Solution:**

```python
n = int(input())
i = 1
p = 1  # We print this value and increment it
# First loop is for printing rows
while i <= n:
    j = 1
    # Second loop is for printing columns
    while j <= i:
        print(p, end="")
        j += 1
        p += 1
    print()
    i += 1
```

---

### Right-Angled Triangle - Repeated Row Numbers

**Problem:** Print a right-angled triangle where each row repeats its row number.

**Pattern for N = 4:**

```
1
22
333
4444
```

**Solution:**

```python
n = int(input())
i = 1
# First loop is for printing rows
while i <= n:
    j = 1
    # Second loop is for printing columns
    while j <= i:
        print(i, end="")
        j += 1
    print()
    i += 1
```

---

### Square Pattern - Alphabet Columns

**Problem:** Print a square pattern with alphabets from A onwards in columns.

**Pattern for N = 4:**

```
ABCD
ABCD
ABCD
ABCD
```

**Solution:**

```python
n = int(input())
i = 1
# First loop is for printing rows
while i <= n:
    j = 1
    # Second loop is for printing columns
    while j <= n:
        # ord method: Gives the ASCII value of character
        # chr method: Gives the character of the ASCII value
        characterToPrint = chr(ord("A") + j - 1)
        print(characterToPrint, end="")
        j += 1
    print()
    i += 1
```

---

### Square Pattern - Alphabet Rows

**Problem:** Print a square pattern where each row starts with a different alphabet.

**Pattern for N = 4:**

```
ABCD
BCDE
CDEF
DEFG
```

**Note:** Not every row starts with A.

**Solution 1: Better algorithmic efficiency**

```python
n = int(input())
i = 1
c = ord("A")
# First loop is for printing rows
while i <= n:
    j = 1
    # Second loop is for printing columns
    while j <= n:
        # ord method: Gives the ASCII value of character
        # chr method: Gives the character of the ASCII value
        characterToPrint = chr(c + j - 1)
        print(characterToPrint, end="")
        j += 1
    print()
    i += 1
    c += 1
```

**Solution 2: Alternative approach**

```python
n = int(input())
i = 1
# First loop is for printing rows
while i <= n:
    j = 1
    c = chr(ord("A") + i - 1)
    # Second loop is for printing columns
    while j <= n:
        # ord method: Gives the ASCII value of character
        # chr method: Gives the character of the ASCII value
        characterToPrint = chr(ord(c) + j - 1)
        print(characterToPrint, end="")
        j += 1
    print()
    i += 1
```

---

### Right-Angled Triangle - Repeated Alphabets

**Problem:** Print a right-angled triangle where each row repeats its corresponding alphabet.

**Pattern for N = 3:**

```
A
BB
CCC
```

**Solution:**

```python
n = int(input())
i = 1
c = ord("A")
# First loop is for printing rows
while i <= n:
    j = 1
    # Second loop is for printing columns
    while j <= i:
        # ord method: Gives the ASCII value of character
        # chr method: Gives the character of the ASCII value
        characterToPrint = chr(c)
        print(characterToPrint, end="")
        j += 1
    print()
    i += 1
    c += 1
```

---

### Inverted Triangle - Stars

**Problem:** Print an inverted triangle pattern with stars.

**Pattern for N = 4:**

```
****
***
**
*
```

**Solution:**

```python
n = int(input())
i = 1
# First loop is for printing rows
while i <= n:
    j = 1
    # Second loop is for printing columns
    while j <= n - i + 1:
        print("*", end="")
        j += 1
    print()
    i += 1
```

---

### Inverted Triangle - Sequential Numbers

**Problem:** Print an inverted triangle with numbers starting from 1.

**Pattern for N = 4:**

```
1234
123
12
1
```

**Solution:**

```python
n = int(input())
i = 1
# First loop is for printing rows
while i <= n:
    j = 1
    p = 1
    # Second loop is for printing columns
    while j <= n - i + 1:
        print(p, end="")
        j += 1
        p += 1
    print()
    i += 1
```

---

### Inverted Triangle - Decreasing Row Numbers

**Problem:** Print an inverted triangle where each row repeats a decreasing number.

**Pattern for N = 4:**

```
4444
333
22
1
```

**Solution:**

```python
n = int(input())
i = 1
# First loop is for printing rows
while i <= n:
    j = 1
    # Second loop is for printing columns
    while j <= n - i + 1:
        print(n - i + 1, end="")
        j += 1
    print()
    i += 1
```

---

### Mirror Pattern - Right-Aligned Stars

**Problem:** Print a right-aligned triangle pattern with spaces.

**Pattern for N = 4:**

```
   *
  **
 ***
****
```

**Solution:**

```python
n = int(input())
i = 1
# First loop is for printing rows
while i <= n:
    spaces = 1
    # Second loop is for printing spaces
    while spaces <= n - i:
        print(" ", end="")
        spaces += 1
    stars = 1
    # Third loop is for printing stars
    while stars <= i:
        print("*", end="")
        stars += 1
    print()
    i += 1
```

---

### Mirror Pattern - Right-Aligned Numbers

**Problem:** Print a right-aligned triangle with sequential numbers.

**Pattern for N = 4:**

```
   1
  12
 123
1234
```

**Solution:**

```python
n = int(input())
i = 1
# First loop is for printing rows
while i <= n:
    spaces = 1
    # Second loop is for printing spaces
    while spaces <= n - i:
        print(" ", end="")
        spaces += 1
    j = 1
    # Third loop is for printing numbers
    while j <= i:
        print(j, end="")
        j += 1
    print()
    i += 1
```

---

### Isosceles Triangle - Palindrome Numbers

**Problem:** Print an isosceles triangle with palindrome number pattern.

**Pattern for N = 4:**

```
   1
  121
 12321
1234321
```

**Solution:**

```python
n = int(input())
i = 1
# First loop is for printing rows
while i <= n:
    spaces = 1
    # Second loop is for printing spaces
    while spaces <= n - i:
        print(" ", end="")
        spaces += 1
    j = 1
    p = 1  # For increasing sequence
    # Third loop is for printing increasing numbers
    while j <= i:
        print(p, end="")
        j += 1
        p += 1
    # Fourth loop is for decreasing sequence
    p = i - 1
    while p >= 1:
        print(p, end="")
        p -= 1
    print()
    i += 1
```

---

### Isosceles Triangle - Starting from Row Number

**Problem:** Print an isosceles triangle pattern starting each row from its row number.

**Pattern for N = 4:**

```
   1
  232
 34543
4567654
```

**Note:** The dots represent spaces.

**Solution:**

```python
n = int(input())
i = 1
# First loop is for printing rows
while i <= n:
    spaces = 1
    # Second loop is for printing spaces
    while spaces <= n - i:
        print(" ", end="")
        spaces += 1
    j = 1
    p = i
    # Third loop is for printing increasing numbers
    while j <= i:
        print(p, end="")
        j += 1
        p += 1
    # Fourth loop is for decreasing sequence
    p = 2 * i - 2
    while p >= i:
        print(p, end="")
        p -= 1
    print()
    i += 1
```

---

### Right-Angled Triangle - Reverse Numbers

**Problem:** Print a right-angled triangle with numbers in decreasing order from row number.

**Pattern for N = 4:**

```
1
21
321
4321
```

**Solution:**

```python
n = int(input())
i = 1
# First loop is for printing rows
while i <= n:
    j = 1
    p = i
    # Second loop is for printing columns
    while j <= i:
        print(p, end="")
        j += 1
        p -= 1
    print()
    i += 1
```

---

### Right-Angled Triangle - Alphabets Starting from Row

**Problem:** Print a right-angled triangle with alphabets, each row starting from its corresponding alphabet.

**Pattern for N = 4:**

```
A
BC
CDE
DEFG
```

**Solution:**

```python
n = int(input())
i = 1
c = ord("A")
# First loop is for printing rows
while i <= n:
    j = 1
    inner_chr = c
    # Second loop is for printing columns
    while j <= i:
        # ord method: Gives the ASCII value of character
        # chr method: Gives the character of the ASCII value
        characterToPrint = chr(inner_chr)
        print(characterToPrint, end="")
        j += 1
        inner_chr += 1
    print()
    i += 1
    c += 1
```

---

### Right-Angled Triangle - Reverse Alphabets

**Problem:** Print a right-angled triangle starting from the last alphabet and going backwards.

**Pattern for N = 5:**

```
E
DE
CDE
BCDE
ABCDE
```

**Solution:**

```python
n = int(input())
i = 1
c = ord("A") + n - 1
# First loop is for printing rows
while i <= n:
    j = 1
    inner_chr = c
    # Second loop is for printing columns
    while j <= i:
        # ord method: Gives the ASCII value of character
        # chr method: Gives the character of the ASCII value
        characterToPrint = chr(inner_chr)
        print(characterToPrint, end="")
        j += 1
        inner_chr += 1
    print()
    i += 1
    c -= 1
```

---

### Isosceles Triangle - Stars with Symmetry

**Problem:** Print an isosceles triangle with stars, symmetrical on both sides.

**Pattern for N = 4:**

```
   *
  ***
 *****
*******
```

**Solution:**

```python
n = int(input())
i = 1
# First loop is for printing rows
while i <= n:
    spaces = 1
    # Second loop is for printing spaces
    while spaces <= n - i:
        print(" ", end="")
        spaces += 1
    j = 1
    p = 1
    # Third loop is for printing first half stars
    while j <= i:
        print("*", end="")
        j += 1
        p += 1
    # Fourth loop is for printing second half stars
    p = i - 1
    while p >= 1:
        print("*", end="")
        p -= 1
    print()
    i += 1
```

---

### Diamond Pattern - Stars

**Problem:** Print a diamond pattern with stars.

**Note:** N is always odd.

**Pattern for N = 5:**

```
   *
  ***
 *****
  ***
   *
```

**Solution:**

```python
n = int(input())  # e.g. 5 -> middle row has 5 stars

# Upper half (including middle)
i = 1
while i <= (n + 1) // 2:
    spaces = 1
    while spaces <= ((n + 1) // 2) - i:
        print(" ", end="")
        spaces += 1

    stars = 1
    while stars <= (2 * i - 1):
        print("*", end="")
        stars += 1

    print()
    i += 1

# Lower half
i = (n + 1) // 2 - 1
while i >= 1:
    spaces = 1
    while spaces <= ((n + 1) // 2) - i:
        print(" ", end="")
        spaces += 1

    stars = 1
    while stars <= (2 * i - 1):
        print("*", end="")
        stars += 1

    print()
    i -= 1
```

---

### Mixed Pattern - Numbers with Asterisk

**Problem:** Print a pattern with numbers and an asterisk at diagonal position.

**Pattern for N = 5:**

```
5432*
543*1
54*21
5*321
*4321
```

**Solution:**

```python
n = int(input())

i = 1
while i <= n:
    j = 1
    while j <= n:
        # When column matches current row → print '*'
        if j == n - i + 1:
            print('*', end="")
        else:
            print(n - j + 1, end="")
        j += 1
    print()
    i += 1
```

---

### Inverted Mirror Pattern - Stars with Leading Spaces

**Problem:** Print an inverted triangle with increasing leading spaces.

**Pattern for N = 4:**

```
****
 ***
  **
   *
```

**Solution:**

```python
n = int(input())
i = 1
# First loop is for printing rows
while i <= n:
    j = 1
    spaces = 1
    while spaces <= i:
        print(" ", end="")
        spaces += 1
    # Second loop is for printing columns
    while j <= n - i + 1:
        print("*", end="")
        j += 1
    print()
    i += 1
```

---

### Inverted Mirror Pattern - Using Functions

**Problem:** Print an inverted triangle with spaces using a function approach.

**Pattern for N = 4:**

```
****
 ***
  **
   *
```

**Solution:**

```python
def ninjaPuzzle(n):
    i = 1
    while i <= n:
        # Print leading spaces
        spaces = 1
        while spaces < i:
            print(" ", end="")
            spaces += 1

        # Print stars
        stars = n - i + 1
        while stars > 0:
            print("*", end="")
            stars -= 1

        print()  # Move to next line
        i += 1
```

---

### Key Pattern Concepts Summary

**Pattern Components:**

- Rows (i): Outer loop controls number of rows
- Columns (j): Inner loop controls elements per row
- Spaces: Additional loop for alignment in mirror/isosceles patterns

**Common Formulas:**

- Right-angled triangle columns: j <= i
- Inverted triangle columns: j <= n - i + 1
- Spaces for mirror patterns: spaces <= n - i
- Palindrome patterns: ascending then descending sequences

**Character Patterns:**

- ord("A"): Returns ASCII value 65
- chr(65): Returns character 'A'
- Sequential alphabets: chr(ord("A") + offset)

**Pattern Types:**

1. Square patterns: Both loops run n times
2. Right-angled triangles: Inner loop depends on row number
3. Inverted triangles: Inner loop decreases with row number
4. Mirror patterns: Include space loop before element loop
5. Isosceles patterns: Spaces + ascending + descending elements
6. Diamond patterns: Combine upper and lower triangular sections

**Problem-Solving Approach:**

1. Identify pattern type (square, triangle, diamond)
2. Determine what to print (\*, number, character)
3. Calculate number of elements per row
4. Identify if spaces are needed for alignment
5. Check for special conditions (palindrome, diagonal elements)
