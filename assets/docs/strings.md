### Python Strings - Complete Guide

This document covers comprehensive Python string operations, concepts, and problem-solving techniques. Topics include: mutability vs immutability in Python, string immutability concept, character frequency counting, string slicing and indexing (positive and negative), memory location tracking with id() function, palindrome checking using two-pointers, string interpolation methods (%, format(), f-strings), built-in string methods (upper, lower, split, join, find), string manipulation algorithms including compression, substring generation, reversal operations, character removal, duplicate removal, word-wise reversal, and pattern matching. Each topic demonstrates string immutability, efficient string operations, and algorithmic problem-solving with strings.

---

### Mutability vs Immutability Concepts

## Mutability

**Definition:** When we create a variable, it gets a location in memory. When we update it, the update happens at the same memory location.

**Example:** Writing on paper with pencil - we can erase and write on the same line and place.

---

## Immutability

**Definition:** When we create a variable, it gets a location in memory. When we try to update it, it gets a new location in memory.

**Example:** Writing on paper with pen - we cannot erase it and need to write in a different place.

---

## Python String Immutability

**Important:** Strings in Python are immutable. Lists/Arrays are mutable.

**Demonstration:**

```python
username = "vinay"
print(id(username))

username += " Choudhary"
print(id(username))

# Output:
# 2674161234688
# 2674173621296
```

**Explanation:** When we update the username, it gets a new memory location, demonstrating immutability.

---

### Character Frequency in String

**Problem:** Find how many times a character is repeated in a string.

**Solution 1: Using while loop**

```python
def check_char_freq(string, char):
    idx = 0
    count = 0
    while idx < len(string):
        if string[idx] == char:
            count += 1
        idx += 1
    return count

check_char_freq("happy birthday", "h")
```

---

**Solution 2: Using for loop with range**

```python
def check_char_freq(string, char):
    count = 0
    for idx in range(0, len(string)):
        if string[idx] == char:
            count += 1
        idx += 1
    return count
```

---

**Solution 3: Iterating directly over string (Best)**

```python
def check_char_freq(string, char):
    count = 0
    for curr_char in string:
        if curr_char == char:
            count += 1
    return count
```

**Time Complexity:** O(n)
**Space Complexity:** O(1)

---

### String Slicing Operations

**Syntax:** `string[start:end:step]`

- Returns characters from index start to end-1
- Step defines the increment

## Basic Slicing

```python
email = "vinaychoudhary2401@gmail.com"
print(email[1:5])      # Output: inay
```

---

## Negative Indexing

```python
email = "vinaychoudhary2401@gmail.com"
print(email[-6:-1])    # Output: il.co
```

**Note:** Negative indices count from the end of the string.

---

## Slicing with Step

```python
email = "vinaychoudhary2401@gmail.com"
print(email[0:6:2])    # Output: vny
```

**Explanation:** Takes every 2nd character from index 0 to 5.

---

## Reverse with Negative Step

```python
email = "vinaychoudhary2401@gmail.com"
print(email[-2:-6:-1]) # Output: oc.l
```

---

### Complete String Reversal

```python
email = "vinaychoudhary2401@gmail.com"
print(email[::-1])     # Output: moc.liamg@1042yrahduohcyaniv
```

**Common Pattern:** `[::-1]` is the standard way to reverse a string in Python.

---

### Memory Location Tracking

**Function:** `id()` returns the memory address of an object.

**Example:**

```python
username = "vinay"
print(id(username))

username += " Choudhary"
print(id(username))

# Output:
# 2674161234688
# 2674173621296
```

**Explanation:** When updating the username, it gets a new memory location, demonstrating string immutability.

---

### Check String Palindrome - Two Pointers

**Problem:** Check if the given string is a palindrome (reads the same forwards and backwards).

**Solution:**

```python
def check_palindrome(string):
    n = len(string)  # Length of string
    i = 0            # Low pointer starts from left most
    j = n - 1        # High pointer starts from right most
    while i <= j:    # Make sure we don't loop if low and high cross each other
        if string[i] != string[j]:
            return False
        i += 1       # Move low pointer to the right
        j -= 1       # Move high pointer to the left
    return True

check_palindrome("naman")  # Output: True
```

**Algorithm:**

1. Use two pointers: one at start, one at end
2. Compare characters at both pointers
3. Move pointers toward center
4. If any mismatch found, return False

**Time Complexity:** O(n)
**Space Complexity:** O(1)

---

### String Interpolation Methods

## Method 1: Using % Operator

```python
name = "Vinay"
email = "VC@gmail.com"

print("my name is: %s and email is: %s" % (name, email))
# Output: my name is: Vinay and email is: VC@gmail.com
```

**Format Specifiers:**

- `%s` - String
- `%d` - Integer
- `%f` - Float

---

**Float Formatting with Decimals:**

```python
num = 12.3488
print("the num is %.2f" % (num))
# Output: the num is 12.35
```

**Note:** `%.2f` formats float to 2 decimal places.

---

## Method 2: Using format() Function

```python
name = "Vinay"
email = "VC@gmail.com"

print("my name is: {} and email is: {}".format(name, email))
# Output: my name is: Vinay and email is: VC@gmail.com
```

---

**Using Index in format():**

```python
name = "Vinay"
email = "VC@gmail.com"

print("my name is: {1} and email is: {0}".format(name, email))
# Output: my name is: VC@gmail.com and email is: Vinay
```

**Explanation:** Indices allow reordering of arguments.

---

## Method 3: Using f-Strings (Recommended)

```python
name = "Vinay"
email = "VC@gmail.com"
value = f"my name is: {name} and email is: {email}"
print(value)
# Output: my name is: Vinay and email is: VC@gmail.com
```

**Advantages:**

- Most readable and concise
- Allows expressions inside braces
- Faster than other methods

---

### Built-in String Methods

## upper() - Convert to Uppercase

```python
email = "VC@gmail.com"
print(email.upper())  # Output: VC@GMAIL.COM
```

---

## split() - Split String into List

```python
name = "Vinay Ch"
print(name.split(" "))  # Output: ['Vinay', 'Ch']
```

**Note:** Splits string at specified delimiter (space in this case).

---

## join() - Join List into String

```python
li = ['Vinay', 'Ch']
print(" ".join(li))  # Output: Vinay Ch
```

**Syntax:** `separator.join(iterable)`

---

## find() - Find Substring Position

```python
email = "VC@gmail.com"
print(email.find("gm"))  # Output: 3
```

**Note:** Returns -1 if substring not found.

---

### String Memory Optimization

**Problem:** What will be the output of the following code?

```python
s = "abcd"
a = "abcd"
print(id(s))
print(id(a))
if id(s) == id(a):
    print("They are same")
else:
    print("They are not same")
```

**Answer:** This code initializes two strings "s" and "a", both with same values "abcd". It then checks if the memory addresses of these strings are the same using the `id()` function. Since strings are immutable in Python, if two strings have the same value, they share the same memory address for optimization purposes.

**Output:** "They are same"

**Concept:** Python uses string interning to optimize memory by reusing immutable string objects.

---

### Addition of non-negative integers, whic are in the form of String

**Problem:** You are given two non-negative integers, 'NUM1' and 'NUM2', in the form of strings. Return the sum of both strings.

**Solution:**

```python
def stringSum(num1, num2):
    sum = int(num1) + int(num2)
    return str(sum)

result = stringSum("44", "6")
print(result)  # Output: 50
```

**Algorithm:**

1. Convert string numbers to integers
2. Add the integers
3. Convert result back to string

---

### Count total number of Words in String

**Problem:** Find and return the total number of words present in the string. Two words have only a single space in between. No leading or trailing spaces.

**Solution 1: Using Built-in split()**

```python
def countWords(string):
    if len(string) == 0:
        return 0
    return len(string.split(" "))

print(countWords("Hello World India"))  # Output: 3
```

---

**Solution 2: Counting Spaces**

```python
def countWords(string):
    # If the string is empty, return 0
    if len(string) == 0:
        return 0

    # Count the number of spaces and add 1
    # (number of words = number of spaces + 1)
    count = 1
    for char in string:
        if char == ' ':
            count += 1

    return count

print(countWords("Hello World India"))  # Output: 3
```

**Algorithm:** Number of words = Number of spaces + 1 (for strings with no leading/trailing spaces)

**Time Complexity:** O(n)

---

### Reverse Each Word in Sentence

**Problem:** Print each word in sentence in reverse order while maintaining word positions.

**Example:** "This is" → "sihT si"

**Solution:**

```python
def reverseEachWord(string):
    if len(string) == 0:
        return 0
    rev = string.split(" ")
    result = ""
    for word in rev:
        result += word[::-1]
        result += " "
    return result[:-1]

print(reverseEachWord("This is"))  # Output: sihT si
```

**Algorithm:**

1. Split string into words
2. Reverse each word individually using slicing
3. Join words back with spaces
4. Remove trailing space

**Time Complexity:** O(n)

---

### String Compression

**Problem:** Compress a string by replacing consecutive repeated characters with character + count.

**Example:** "aaaabbbceed" → "a4b3c2ed"

**Solution:**

```python
def string_compression(s):
    if s == "":
        return s
    result = ""
    count = 1
    for i in range(1, len(s)):
        if s[i] == s[i-1]:
            count += 1
        else:
            result += (s[i-1] + (str(count) if count > 1 else ""))
            count = 1

    result += (s[-1] + (str(count) if count > 1 else ""))
    return result

print(string_compression("aaaabbbceed"))  # Output: a4b3c2e2d
```

**Algorithm:**

1. Compare current character with previous
2. If same, increment count
3. If different, append previous character with count (if > 1)
4. Reset count to 1
5. Handle last character separately

**Time Complexity:** O(n)
**Space Complexity:** O(n) for result string

---

### find All Substrings for the given string

**Problem:** Find all the substrings for given input string.

**Solution 1: Using Slice (Better)**

```python
def get_substrings(inp):
    for start in range(0, len(inp)):
        for end in range(start, len(inp)):
            s = inp[start:end+1]
            print(s)

get_substrings("abcd")
```

**Output:**

```
a
ab
abc
abcd
b
bc
bcd
c
cd
d
```

---

**Solution 2: Using Brute Force**

```python
def get_substrings(inp):
    for start in range(0, len(inp)):
        for end in range(start, len(inp)):
            s = ""
            for k in range(start, end + 1):
                s += inp[k]
            print(s)

get_substrings("abcd")
```

**Time Complexity:**

- Solution 1: O(n²) for generation, O(n) for each slice
- Solution 2: O(n³) due to inner loop

**Space Complexity:** O(n) for each substring

---

### given two strings check if one is the reverse of the other string

**Problem:** Given two strings, determine if one is the reverse of the other. Return True if one string is the reverse of the other, otherwise return False.

**Solution:**

```python
def is_reverse_string(str1, str2):
    rev2 = str2[::-1]
    rev1 = str1[::-1]
    if rev2 == str1:
        return True
    elif rev1 == str2:
        return True
    else:
        return False

result = is_reverse_string("abcd", "dcba")
print(result)  # Output: True
```

**Simplified Version:**

```python
def is_reverse_string(str1, str2):
    return str1 == str2[::-1] or str2 == str1[::-1]
```

**Time Complexity:** O(n)

---

### Remove All Occurrences of a Character from a string

**Problem:** Given a string and a character X, write a function to remove all occurrences of the character X from the string.

**Solution:**

```python
def remove_all_occurrences_of_char(input_string, char_to_remove):
    result = ""
    for char in input_string:
        if char != char_to_remove:
            result += char
    return result

result = remove_all_occurrences_of_char("adasadsdsd", "s")
print(result)  # Output: adaddddd
```

**Algorithm:**

1. Iterate through each character
2. Add to result only if it's not the character to remove
3. Return result string

**Time Complexity:** O(n)
**Space Complexity:** O(n) for result string

---

### Remove Consecutive Duplicates from string

**Problem:** You are given a string consisting of lower and upper case characters. Remove the consecutive duplicate characters and return the new string.

**Example:** "aabbcssddaddd" → "abcsdad"

**Solution:**

```python
def removeConsecutiveDuplicates(string):
    if len(string) == 0:
        return ""
    result = string[0]
    for i in range(1, len(string)):
        if string[i] != string[i-1]:
            result += string[i]
    return result

new_string = removeConsecutiveDuplicates("aabbcssddaddd")
print(new_string)  # Output: abcsdad
```

**Algorithm:**

1. Start with first character in result
2. Compare each character with previous
3. Add to result only if different from previous
4. Return result string

**Time Complexity:** O(n)
**Space Complexity:** O(n)

---

### Reverse String Word-Wise

**Problem:** Reverse the given string word-wise. The last word should come first, last-second word at second place, and so on. Individual words remain as is.

**Example:** "today is holiday in india" → "india in holiday is today"

**Solution:**

```python
def reverseStringWordWise(string):
    if len(string) == 0:
        return ""
    result = ""
    words = string.split(" ")
    result = words[::-1]
    # If we also want to reverse each char in word:
    # for word in words:
    #     result += (word[::-1])
    #     result += " "
    return " ".join(result)

new_rev_string = reverseStringWordWise("today is holiday in india")
print(new_rev_string)  # Output: india in holiday is today
```

**Algorithm:**

1. Split string into words using split()
2. Reverse the list of words using slicing [::-1]
3. Join words back with spaces using join()

**Time Complexity:** O(n)
**Space Complexity:** O(n)

---

### Given a string find the pattern in the given string

**Problem:** Given a string 'str' and a pattern 'pat', find all occurrences of the pattern in the string. Print the starting positions of all occurrences.

**Example:** "hidhdvnshidnmasndndhi" with pattern "hi" → [0, 9, 19]

**Solution:**

```python
def findSubstringIndices(string, pattern):
    indices = []
    n = len(string)
    m = len(pattern)

    for i in range(n - m + 1):
        # print(i, i+m)
        if string[i:i + m] == pattern:
            indices.append(i)

    return indices

result = findSubstringIndices("hidhdvnshidnmasndndhi", "hi")
print(result)  # Output: [0, 9, 19]
```

**Algorithm:**

1. Iterate through string up to (n - m + 1) positions
2. Extract substring of pattern length at each position
3. Compare extracted substring with pattern
4. If match, add starting index to result list
5. Return list of all matching indices

**Time Complexity:** O(n \* m) where n is string length, m is pattern length
**Space Complexity:** O(k) where k is number of occurrences

---

### find the longest substring in a string

**Problem:** Given a string s, find the length (and substring) of the longest substring without repeating characters.

**Solution:**

```python
def longest_unique_substring(s: str):
    char_index = {}
    left = 0
    max_len = 0
    start = 0

    for right in range(len(s)):
        if s[right] in char_index and char_index[s[right]] >= left:
            left = char_index[s[right]] + 1

        char_index[s[right]] = right

        if right - left + 1 > max_len:
            max_len = right - left + 1
            start = left

    return max_len, s[start:start + max_len]


s = "abcabcbb"
length, substring = longest_unique_substring(s)
print("Length:", length)
print("Substring:", substring)
```

**Time Complexity:** O(n)
**Space Complexity:** O(n) (for hash map)

---

### Key String Concepts Summary

**String Immutability:**

- Strings cannot be modified in-place
- Any modification creates a new string object
- Python optimizes by reusing identical string objects (string interning)

**String Slicing:**

- Syntax: `string[start:end:step]`
- Negative indices count from end
- `[::-1]` reverses string
- Slicing creates new string (doesn't modify original)

**String Interpolation Methods:**

1. `%` operator: `"Hello %s" % name`
2. `format()`: `"Hello {}".format(name)`
3. f-strings: `f"Hello {name}"` (recommended, fastest)

**Common String Methods:**

- `upper()`, `lower()` - Case conversion
- `split(delimiter)` - Split into list
- `join(iterable)` - Join list into string
- `find(substring)` - Find position (-1 if not found)
- `replace(old, new)` - Replace substring
- `strip()` - Remove leading/trailing whitespace

**Two-Pointer Technique:**

- Efficient for palindrome checking
- O(1) space complexity
- Compare characters from both ends moving toward center

**String Building:**

- Concatenation with += creates new string each time
- For multiple concatenations, use list and join()
- Example: `''.join(list_of_strings)` is more efficient

**Common Patterns:**

1. **Character Frequency:** Iterate and count
2. **Reversal:** Use slicing `[::-1]` or two pointers
3. **Compression:** Track consecutive characters
4. **Substring Generation:** Nested loops for all combinations
5. **Pattern Matching:** Sliding window approach

**Algorithm Techniques:**

- **Sliding Window:** For substring problems
- **Two Pointers:** For palindrome, reversal
- **Character Comparison:** For pattern matching
- **Split and Join:** For word-level operations

**Time Complexity Considerations:**

- String concatenation: O(n) for each operation
- Slicing: O(k) where k is slice length
- String comparison: O(n)
- Building string in loop: O(n²) (use list instead)

**Best Practices:**

1. Use f-strings for string formatting
2. Use slicing for reversal and substrings
3. Use join() for building strings from parts
4. Avoid repeated concatenation in loops
5. Remember strings are immutable - plan accordingly
6. Use appropriate methods (split, join, find) over manual iteration when possible

**Problem-Solving Strategies:**

1. Identify if problem requires character-level or word-level operations
2. Consider if two-pointer technique applicable
3. Use slicing for reversal and substring extraction
4. For pattern matching, consider sliding window
5. Build result in list then join if multiple concatenations needed
6. Remember string immutability - can't modify in place
