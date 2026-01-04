### Python Dictionaries - Complete Guide

This document covers comprehensive Python dictionary concepts, operations, and problem-solving techniques. Topics include: dictionary key-value pair structure, key immutability rules (strings and tuples allowed, lists not allowed), dictionary mutability for values, adding and updating key-value pairs, accessing values using bracket notation and get() method, deleting keys using pop() and del, dictionary methods (keys(), values(), items()), iterating over dictionaries, copying dictionaries to new memory locations, nested dictionaries (dictionary of dictionaries), frequency counting algorithms using dictionaries, finding duplicate characters and elements, word frequency analysis, anagram checking using character frequency maps, finding unique elements, maximum frequency element detection, majority element finding, counting unique values per key, and finding missing and repeating numbers. Each topic demonstrates hash-based efficient lookups, frequency mapping patterns, and dictionary-based algorithmic optimizations.

---

### Dictionary Fundamentals

**Definition:** Dictionary stores data in `{"key": value}` pairs.

**Key Rules:**

- Keys must be immutable for better performance (strings, tuples allowed)
- Keys cannot be lists (lists are mutable)
- Dictionaries themselves are mutable (values can be updated)

**Declaration:**

- Using curly braces: `{}`
- Using dict() function: `dict()`

**Why Keys Must Be Immutable:**

- Dictionaries use hashing for O(1) lookup
- Hash values must remain constant
- Mutable objects can change, breaking hash consistency

---

### Creating and Displaying Dictionaries

```python
social_data = {"linkedIn": 2000, "fb": 1000, "Instagram": 30000, "X": 500}
print(social_data)
# Output: {'linkedIn': 2000, 'fb': 1000, 'Instagram': 30000, 'X': 500}
```

**Structure:** Each entry is a key-value pair separated by colons.

---

### Adding and Updating Dictionary

Update Existing Key

```python
# Update a key in dict
social_data["X"] = 5
social_data["Instagram"] = 25000

print(social_data)
# Output: {'linkedIn': 2000, 'fb': 1000, 'Instagram': 25000, 'X': 5}
```

---

Add New Key

```python
# Add a key in dict
social_data["Youtube"] = 15000

print(social_data)
# Output: {'linkedIn': 2000, 'fb': 1000, 'Instagram': 25000, 'X': 5, 'Youtube': 15000}
```

**Note:** Same syntax for adding and updating - if key exists, it updates; if not, it adds.

**Time Complexity:** O(1) average case

---

### Dictionary Methods

keys() - Get All Keys

```python
print(social_data.keys())
# Output: dict_keys(['linkedIn', 'fb', 'Instagram', 'X', 'Youtube'])
```

**Returns:** A view object containing all dictionary keys.

---

values() - Get All Values

```python
print(social_data.values())
# Output: dict_values([2000, 1000, 25000, 5, 15000])
```

**Returns:** A view object containing all dictionary values.

---

items() - Get Key-Value Pairs as Tuples

```python
print(social_data.items())
# Output: dict_items([('linkedIn', 2000), ('fb', 1000), ('Instagram', 25000), ('X', 5), ('Youtube', 15000)])
```

**Returns:** A view object containing (key, value) tuples.

**Important:** Each item is a tuple, making it useful for iteration.

---

### Accessing Dictionary Values

Method 1: Using Bracket Notation []

```python
print(social_data["fb"])
# Output: 1000
```

**Note:** Raises `KeyError` if key doesn't exist.

---

Method 2: Using get() Method

```python
print(social_data.get("Youtube"))
# Output: 15000
```

**Advantage:** Returns `None` if key doesn't exist (no error raised).

**Optional Default Value:**

```python
social_data.get("TikTok", 0)  # Returns 0 if "TikTok" not found
```

---

### Deleting from Dictionary

Method 1: pop() - Remove and Return Value

```python
print(social_data.pop("fb"))
# Output: 1000
```

**Returns:** The value associated with the removed key.

---

Method 2: del - Delete Key-Value Pair

```python
del social_data["X"]
print(social_data)
# Output: {'linkedIn': 2000, 'Instagram': 25000, 'Youtube': 15000}
```

**Note:** Does not return the value.

---

Method 3: clear() - Remove All Items

```python
social_data.clear()
print(social_data)
# Output: {}
```

---

### Dictionary Access Error Example

**Question:** What will be the output?

```python
d = {1: 2, "abc": 5, "def": 7}
print(d[0])
```

**Answer:** The code will raise a `KeyError` because the key `0` does not exist in the dictionary.

**Lesson:** Always check if key exists or use `get()` method for safe access.

---

### Dictionary Update Example

**Question:** What will be the output?

```python
a = {1: 2, 'list': [1, 2], 3: 5}
a.pop('list')
a['list'] = [3, 5]
print(a['list'])
```

**Answer:** `[3, 5]`

**Explanation:**

1. First `pop('list')` removes the key 'list' and its value [1, 2]
2. Then `a['list'] = [3, 5]` adds a new key 'list' with value [3, 5]
3. Print shows the new value

---

### Iterating Over Dictionaries

Method 1: Iterate Over Keys

```python
social_data = {"linkedIn": 2000, "fb": 1000, "Instagram": 30000, "X": 500}
for key in social_data:
    print(key, social_data[key])

# Output:
# linkedIn 2000
# fb 1000
# Instagram 30000
# X 500
```

---

Method 2: Iterate Over Items (Key-Value Pairs)

```python
for pair in social_data.items():
    print(pair, pair[0], pair[1])

# Output:
# ('linkedIn', 2000) linkedIn 2000
# ('fb', 1000) fb 1000
# ('Instagram', 30000) Instagram 30000
# ('X', 500) X 500
```

**Better Way Using Unpacking:**

```python
for key, value in social_data.items():
    print(key, value)
```

---

### Iterate Keys Only Example

**Question:** What will be the output?

```python
d = {'a': 1, 'b': 2, 'c': 3}
for key in d:
    print(key, end=" ")
```

**Answer:** `a b c`

**Explanation:** Iterating over dictionary directly gives keys only.

---

### Copying Dictionaries

```python
# Copy a dict to a new memory location
new_social_data = social_data.copy()
print(new_social_data)

print(id(new_social_data), id(social_data))

# Output:
# {'linkedIn': 2000, 'fb': 1000, 'Instagram': 30000, 'X': 500}
# 1684745783360 1684745938240
```

**Explanation:** Different memory locations confirm deep copy created.

**Important:** `copy()` creates a shallow copy. For nested dictionaries, use `copy.deepcopy()`.

---

### Nested Dictionaries

**Concept:** Dictionary of dictionaries - outer key uniquely identifies an entity, value is another dictionary containing entity details.

**Example:**

```python
# Individual product dictionaries
product1 = {"name": "iPhone", "price": 1000, "company": "apple"}
product2 = {"name": "Nexus", "price": 20000, "company": "google"}
product3 = {"name": "Galaxy", "price": 15000, "company": "samsung"}

# Creating nested dict
nested_dict = {
    "product1Id": product1,
    "product2Id": product2,
    "product3Id": product3
}

print(nested_dict)

# Output:
# {
# 'product1Id': {'name': 'iPhone', 'price': 1000, 'company': 'apple'},
# 'product2Id': {'name': 'Nexus', 'price': 20000, 'company': 'google'},
# 'product3Id': {'name': 'Galaxy', 'price': 15000, 'company': 'samsung'}
# }
```

---

### Accessing Nested Dictionary Values

**Question:** What will be the output?

```python
nested_dict = {'a': {'x': 1, 'y': 2}, 'b': {'x': 3, 'y': 4}}
print(nested_dict['b']['x'])
```

**Answer:** `3`

**Explanation:**

- `nested_dict['b']` accesses inner dictionary `{'x': 3, 'y': 4}`
- `['x']` then accesses value `3` from inner dictionary

---

### Find Duplicate Characters in String

**Problem:** Find and print all characters that appear more than once in a string.

**Solution:**

```python
def duplicate_charac(inp):
    freq_map = {}  # Initialize empty dict
    # Loop over the string
    for i in range(0, len(inp)):
        # Check if character is already present
        if inp[i] in freq_map:
            freq_map[inp[i]] += 1
        else:
            freq_map[inp[i]] = 1
    # Loop over dict and check if value is greater than 1
    for (key, value) in freq_map.items():
        if value > 1:
            print(key)

duplicate_charac("combination")

# Output:
# o
# i
# n
```

**Algorithm:**

1. Create frequency map dictionary
2. Count occurrences of each character
3. Print characters with frequency > 1

**Time Complexity:** O(n)
**Space Complexity:** O(k) where k is number of unique characters

---

### Find Duplicate Element in Array

**Problem:** Find the duplicate element in an array where each integer appears once except one that appears two or more times.

**Solution:**

```python
def find_duplicate(arr):
    if len(arr) == 0:
        return 0
    ele_freq = {}
    for i in range(0, len(arr)):
        if arr[i] in ele_freq:
            ele_freq[arr[i]] += 1
        else:
            ele_freq[arr[i]] = 1
    for (key, value) in ele_freq.items():
        if value > 1:
            return key

find_duplicate_res = find_duplicate([1, 2, 3, 4, 5, 2, 6])
print(find_duplicate_res)  # Output: 2
```

**Algorithm:**

1. Build frequency dictionary
2. Count occurrences of each element
3. Return element with frequency > 1

**Time Complexity:** O(n)
**Space Complexity:** O(n)

---

### Find Words with Exact K Occurrences

**Problem:** Print all words in a sentence that appear exactly K times.

**Solution:**

```python
def find_dup_words(sentence, occurence):
    if len(sentence) == 0 or occurence == 0:
        return 0
    sen_li = sentence.split(" ")
    word_frq = {}
    for ele in sen_li:
        if ele in word_frq:
            word_frq[ele] += 1
        else:
            word_frq[ele] = 1
    for (key, value) in word_frq.items():
        if value == occurence:
            print(key)

find_dup_words("this is the example of is duplicate in the sen example", 2)

# Output:
# is
# the
# example
```

**Algorithm:**

1. Split sentence into words
2. Build frequency dictionary for words
3. Print words with frequency equal to K

**Time Complexity:** O(n + m) where n is words, m is unique words
**Space Complexity:** O(m)

---

### Check Anagram

**Concept:** Two strings are anagrams if letters of one can be rearranged to form the other.
**Example:** "Listen" and "Silent" are anagrams.

**Conditions:**

1. Lengths must be equal
2. Number of unique characters must be equal
3. Character frequencies must match

**Problem:** Check if two strings form an anagram pair.

**Solution:**

```python
def check_anagram(s1, s2):
    if len(s1) == 0 or len(s2) == 0:
        return False

    # Check the length of strings
    if len(s1) != len(s2):
        return False

    # Create frequency dicts
    d1 = {}
    for ele in s1:
        if ele in d1:
            d1[ele] += 1
        else:
            d1[ele] = 1
    d2 = {}
    for ele in s2:
        if ele in d2:
            d2[ele] += 1
        else:
            d2[ele] = 1

    # Check unique char count
    if len(d1.keys()) != len(d2.keys()):
        return False

    # Check char and freq for d1 in d2
    for pair in d1.items():
        key = pair[0]
        value = pair[1]
        if key in d2 and d2[key] == value:
            continue
        else:
            return False

    return True

check_anagram_res = check_anagram("silent", "listen")
print(check_anagram_res)  # Output: True
```

**Algorithm:**

1. Check if lengths are equal
2. Build frequency dictionaries for both strings
3. Check if number of unique characters match
4. Verify each character's frequency matches

**Time Complexity:** O(n)
**Space Complexity:** O(k) where k is unique characters

---

### Find Unique Element

**Problem:** In an array of size 2M+1, M numbers appear twice and one appears once. Find the unique number.

**Solution:**

```python
def find_unique_element(arr):
    if len(arr) == 0:
        return

    uni_freq = {}
    for ele in arr:
        if ele in uni_freq:
            uni_freq[ele] += 1
        else:
            uni_freq[ele] = 1

    for (key, value) in uni_freq.items():
        if value == 1:
            return key

find_unique_element_res = find_unique_element([1, 3, 4, 5, 1, 2, 3, 4, 5])
print(find_unique_element_res)  # Output: 2
```

**Algorithm:**

1. Build frequency dictionary
2. Find element with frequency 1

**Time Complexity:** O(n)
**Space Complexity:** O(n)

**Alternative:** Use XOR operation for O(1) space complexity.

---

### Maximum Frequency Element

**Problem:** Find the element that occurs most frequently. If tie, return the element that appears first in array.

**Solution:**

```python
def maxfreq(arr):
    if len(arr) == 0:
        return None

    uni_freq = {}
    for ele in arr:
        if ele in uni_freq:
            uni_freq[ele] += 1
        else:
            uni_freq[ele] = 1

    max_freq = 0
    max_element = None

    # Find element with maximum frequency
    # Iterate through array to maintain order
    for ele in arr:
        if uni_freq[ele] > max_freq:
            max_freq = uni_freq[ele]
            max_element = ele
            uni_freq[ele] = 0  # Mark as processed

    return max_element

maxfreq_res = maxfreq([12, 2, 2, 12, 11, 12, 2, 1, 11, 12, 2, 6])
print(maxfreq_res)  # Output: 12
```

**Algorithm:**

1. Build frequency dictionary
2. Iterate through original array to maintain order
3. Track element with maximum frequency
4. Set frequency to 0 after checking to avoid recounting

**Time Complexity:** O(n)
**Space Complexity:** O(n)

---

### Majority Element

**Problem:** Find the element that appears more than floor(N/2) times.

**Solution:**

```python
def majority_element(arr):
    if len(arr) == 0:
        return
    n = len(arr)
    majority_count = n // 2

    # Count frequencies
    freq = {}
    for num in arr:
        if num in freq:
            freq[num] += 1
        else:
            freq[num] = 1

        # Return as soon as we find majority element
        if freq[num] > majority_count:
            return num

majority_element_res = majority_element([4, 2, 1, 4, 4])
print(majority_element_res)  # Output: 4
```

**Algorithm:**

1. Calculate majority threshold (n // 2)
2. Count frequencies while iterating
3. Return immediately when element exceeds threshold

**Optimization:** Early return saves time once majority found.

**Time Complexity:** O(n) best case, average case
**Space Complexity:** O(n)

**Alternative:** Boyer-Moore Voting Algorithm for O(1) space.

---

### Key with Maximum Unique Values

**Problem:** Find the key in a dictionary that has the highest number of unique values in its list.

**Solution:**

```python
def helper(test_dict):
    if not test_dict:
        return None

    max_unique_count = 0
    result_key = None

    for key, values in test_dict.items():
        # Count unique values using set
        unique_count = len(set(values))

        if unique_count > max_unique_count:
            max_unique_count = unique_count
            result_key = key

    return result_key

test_dict = {
    'City': [1, 2, 3, 4],
    'Temperature': [25, 26, 27, 28, 29],
    'Population': [1000, 2000, 3000, 4000],
    'GDP': [5000, 6000, 5000, 6000]
}
helper_res = helper(test_dict)
print(helper_res)  # Output: Temperature
```

**Algorithm:**

1. Iterate through dictionary items
2. Convert each value list to set to get unique count
3. Track key with maximum unique values

**Analysis:**

- City: 4 unique values
- Temperature: 5 unique values (winner)
- Population: 4 unique values
- GDP: 2 unique values (duplicates)

**Time Complexity:** O(n × m) where n is keys, m is average list length
**Space Complexity:** O(m) for set creation

---

### Find Missing and Repeating Numbers

**Problem:** Array contains numbers from 1 to N. One number appears twice, one is missing. Find both.

**Solution:**

```python
def find_missing_and_repeating(arr):
    if len(arr) == 0:
        return
    n = len(arr)
    # Count frequency of each number
    freq = {}
    for num in arr:
        if num in freq:
            freq[num] += 1
        else:
            freq[num] = 1

    repeating = None
    missing = None

    # Find repeating and missing
    for i in range(1, n + 1):
        if i in freq:
            if freq[i] == 2:
                repeating = i
        else:
            missing = i

    return [missing, repeating]

find_missing_and_repeating_res = find_missing_and_repeating([4, 3, 2, 5, 2, 1])
print(find_missing_and_repeating_res)  # Output: [6, 2]
```

**Algorithm:**

1. Build frequency dictionary
2. Iterate from 1 to n
3. If number appears twice, it's repeating
4. If number not in dictionary, it's missing

**Time Complexity:** O(n)
**Space Complexity:** O(n)

**Alternative:** Mathematical approach using sum formulas for O(1) space.

---

### Key Dictionary Concepts Summary

Core Characteristics

**Dictionary Properties:**

- Key-value pair storage
- Keys must be immutable (strings, numbers, tuples)
- Keys must be unique (duplicate keys overwrite)
- Values can be any type (mutable or immutable)
- Unordered (before Python 3.7) / Insertion-ordered (Python 3.7+)
- Mutable - can add/remove/modify entries

**Time Complexity:**

- Access by key: O(1) average
- Insert: O(1) average
- Delete: O(1) average
- Search for key: O(1) average
- Iterate: O(n)

---

### Dictionary Methods

**Access Methods:**

- `dict[key]` - Direct access (raises KeyError if not found)
- `dict.get(key, default)` - Safe access (returns default if not found)

**Modification Methods:**

- `dict[key] = value` - Add or update
- `dict.pop(key)` - Remove and return value
- `del dict[key]` - Remove key-value pair
- `dict.clear()` - Remove all items
- `dict.update(other_dict)` - Merge dictionaries

**View Methods:**

- `dict.keys()` - View of all keys
- `dict.values()` - View of all values
- `dict.items()` - View of (key, value) tuples

**Utility Methods:**

- `dict.copy()` - Shallow copy
- `key in dict` - Check if key exists
- `len(dict)` - Number of key-value pairs

---

### Iteration Patterns

**1. Iterate Over Keys:**

```python
for key in dictionary:
    print(key)
```

**2. Iterate Over Values:**

```python
for value in dictionary.values():
    print(value)
```

**3. Iterate Over Key-Value Pairs:**

```python
for key, value in dictionary.items():
    print(key, value)
```

---

### Common Patterns

**Frequency Counting:**

```python
freq = {}
for item in items:
    if item in freq:
        freq[item] += 1
    else:
        freq[item] = 1
```

**Or using get():**

```python
freq = {}
for item in items:
    freq[item] = freq.get(item, 0) + 1
```

**Or using defaultdict:**

```python
from collections import defaultdict
freq = defaultdict(int)
for item in items:
    freq[item] += 1
```

---

### Nested Dictionaries

**Structure:**

- Outer dictionary: main categories/identifiers
- Inner dictionaries: detailed information
- Access: `nested_dict[outer_key][inner_key]`

**Use Cases:**

- Representing structured data (products, users)
- Configuration settings
- Multi-level categorization
- Database-like structures

---

### Anagram Detection Pattern

**Requirements:**

1. Same length
2. Same character frequencies
3. Same unique character count

**Approach:**

- Build frequency dictionaries for both strings
- Compare dictionaries for equality

---

### Dictionary vs Other Data Structures

**Dictionary vs List:**

- Dictionary: O(1) lookup by key, unordered
- List: O(n) search, O(1) index access, ordered

**Dictionary vs Set:**

- Dictionary: Key-value pairs, keys unique
- Set: Only values, all unique, no duplicates

**Dictionary vs Tuple:**

- Dictionary: Mutable, key-value pairs
- Tuple: Immutable, ordered sequence

---

### Best Practices

**Key Selection:**

1. Use immutable types (strings, numbers, tuples)
2. Choose meaningful, descriptive keys
3. Maintain consistent key types

**Value Storage:**

1. Values can be any type
2. Can store complex structures (lists, dicts, objects)
3. Consider memory usage for large values

**Error Handling:**

1. Use `get()` for safe access
2. Check `if key in dict` before direct access
3. Handle KeyError in try-except when needed

**Performance:**

1. Dictionaries are fast for lookups
2. Avoid frequent dictionary recreation
3. Use dict comprehension for creation when applicable

---

### Problem-Solving Strategies

**When to Use Dictionaries:**

1. Need O(1) lookup by identifier
2. Frequency counting problems
3. Grouping/categorizing data
4. Caching/memoization
5. Representing relationships

**Frequency Pattern:**

- Character frequency: Anagrams, duplicates
- Element frequency: Mode, duplicates, unique elements
- Word frequency: Text analysis

**Hash-Based Optimization:**

- Replace O(n) list searches with O(1) dict lookups
- Trade space for time efficiency
- Use for seen/visited tracking

**Common Algorithms:**

1. **Two Sum:** Use dict to store complements
2. **Anagram Grouping:** Use sorted string as key
3. **LRU Cache:** Combine dict with doubly linked list
4. **Majority Element:** Frequency counting
5. **Missing Number:** Track seen numbers

---

### Dictionary Comprehension

**Syntax:**

```python
{key_expr: value_expr for item in iterable}
```

**Examples:**

```python
# Create frequency dict
freq = {x: items.count(x) for x in set(items)}

# Invert dictionary
inverted = {v: k for k, v in original.items()}

# Filter dictionary
filtered = {k: v for k, v in dict.items() if condition}
```

---

### Memory Considerations

**Space Complexity:**

- Each entry uses memory for key and value
- Dictionary overhead for hash table
- Typical: O(n) space for n entries

**When to Avoid Dictionaries:**

- Need ordered data (use list or OrderedDict)
- Keys are sequential integers (use list)
- Memory is extremely limited
- Don't need O(1) lookup

---

### Advanced Patterns

**Grouping Items:**

```python
groups = {}
for item in items:
    key = get_category(item)
    if key not in groups:
        groups[key] = []
    groups[key].append(item)
```

**Inverting Mapping:**

```python
inverted = {}
for key, value in original.items():
    if value not in inverted:
        inverted[value] = []
    inverted[value].append(key)
```

**Merging Dictionaries:**

```python
merged = {**dict1, **dict2}  # Python 3.5+
merged = dict1 | dict2        # Python 3.9+
```
