### Sorting Definition

A mechanism to re-arrange the elements in a desired order.

## Worst Possible Sorting Algorithm

The re-arrangement i.e permutation. Finding all the possible permutations is the worst sorting algorithm because it takes n! time to calculate all permutations i.e O(n!).

## 1. Selection Sort

Extend the left part of array and eliminate the right part so that the array is sorted. Insertion is an expensive operation so we perform swapping of elements i.e find the minimum element on right part and swap it with first element in the right part until the array is sorted.

## Conditions Required

1. The left part of array is already sorted in increasing order and the right part is unsorted
2. Max element from the left part is less than or equal to minimum element of the right part

## Process

We assume the whole array as right part.

### Selection Sort on array

Sort the given unsorted array arr of size N in non-decreasing order using the selection sort algorithm.

**Time Complexity:** O(n²)

## Solution One

```python
def selectionSort(arr):
    n = len(arr)

    for i in range(n):
        # Assume the current index i has the minimum value
        min_index = i

        # Find the index of the smallest element in the remaining unsorted part
        for j in range(i + 1, n):
            if arr[j] < arr[min_index]:
                min_index = j

        # Swap the smallest element found with the element at index i
        arr[i], arr[min_index] = arr[min_index], arr[i]
    return arr

print(selectionSort([64, 25, 12, 22, 11]))
```

**Output:** `[11, 12, 22, 25, 64]`

## Solution Two

```python
def find_min_ind(li, i):
    # returns the min value
    n = len(li)
    result = i
    for idx in range(i, n):
        if li[idx] < li[result]:
            result = idx
    return result

def sorting_algo(li):
    n = len(li)
    for i in range(0, n):
        min_idx = find_min_ind(li, i)
        if min_idx != i:
            li[i], li[min_idx] = li[min_idx], li[i]

li = [64, 25, 12, 22, 11]
sorting_algo(li)
print(li)
```

**Output:** `[11, 12, 22, 25, 64]`

### 2. Bubble Sort

It swaps adjacent comparison to place the biggest element at its correct index i.e last.

## Key Points

- Condition: `if a[j] > a[j + 1]`
- n - 1 passes are done
- i loop runs till (0, n) or (1, n) and j loop runs till (0, n - i - 1) or (0, n - i)
- i = 1 → j[0, n - 2]
- i = 2 → j[0, n - 3]
- i = 3 → j[0, n - 4]...

### Bubble Sort on array

You are given an integer array arr of size N. You must sort this array using Bubble Sort.

**Solution:**

```python
def bubbleSort(arr: List[int], n: int):

    for i in range(0, n):
        is_swapped = False
        for j in range(0, n - i - 1):
            if arr[j] > arr[j + 1]:
                arr[j], arr[j + 1] = arr[j + 1], arr[j]
                is_swapped = True
        # check for swapping occured or not
        if is_swapped == False:
            # No swapping occured i.e arr is already sorted
            return

bb_arr = [5, 4, 3, 2, 1]
bubbleSort(bb_arr, 5)
print(bb_arr)
```

**Output:** `[1, 2, 3, 4, 5]`

### 3. Insertion Sort

Picks element one-by-one and insert them on the correct position.

## Key Points

- The left part of the array is arranged in increasing order and right part is unsorted
- Insertion/Removing element is costly operation, so we mimic insertion

### Insertion Sort on array

You are given an integer array arr of size N.

**Solution:**

```python
def insertionSort(arr):
    n = len(arr)
    for i in range(1, n):
        key = arr[i]
        j = i - 1

        while j >= 0 and arr[j] > key:
            arr[j + 1] = arr[j]
            j -= 1
        arr[j + 1] = key


in_li = [12, 17, 1, 2, 7, 0, 3, 8, 20]
insertionSort(in_li)
print(in_li)
```

**Output:** `[0, 1, 2, 3, 7, 8, 12, 17, 20]`

### Stability of Sorting Algorithm

When there are 2 or more equal elements, which one will appear first. If the sorting algorithm is stable, the elements will appear as they were before i.e the one which appeared first will remain and so on. But if the sorting algorithm is not stable, the positions will be changed.

### In-Place Sorting Algorithm

When the changes/transformation is done on another arr/list and we update original arr/list through another arr/list, the sorting algorithm is NOT IN PLACE.

When we make the changes in the arr/list itself, then the sorting algorithm is IN PLACE.

### Sorting Algorithm Analysis

| Sorting Algorithm | Complexity | In Place | Stability           | Use Case                                                                                                   | Advantage/Disadvantage                                                                                              |
| ----------------- | ---------- | -------- | ------------------- | ---------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| Selection Sort    | O(n²)      | YES      | NO, Shuffles Values | Where we have heavy/more swap operations                                                                   | Even if arr/list is sorted the complexity will be O(n²)                                                             |
| Bubble Sort       | O(n²)      | YES      | Yes, Retains Values | Where we want to find the largest element                                                                  | If arr/list is sorted it only scans arr/list once and complexity will be O(n)                                       |
| Insertion Sort    | O(n²)      | YES      | Yes, Retains Values | When the arr/list is almost sorted and not many elements are mis-placed. It performs the best in this case | If arr/list is sorted little bit then insertion algo only picks the mis-placed elements and complexity will be O(n) |

### Merge Two Sorted Arrays

You have been given two sorted arrays/lists (ARR1 and ARR2) of size N and M respectively. Merge them into a third array/list such that the third array is also sorted.

**Solution:**

```python
def merge(arr1, n, arr2, m):
    i = 0   # pointer for arr1
    j = 0   # pointer for arr2
    result = []

    # Merge until one array finishes
    while i < n and j < m:
        if arr1[i] <= arr2[j]:
            result.append(arr1[i])
            i += 1
        else:
            result.append(arr2[j])
            j += 1

    # Add remaining elements from arr1
    while i < n:
        result.append(arr1[i])
        i += 1

    # Add remaining elements from arr2
    while j < m:
        result.append(arr2[j])
        j += 1

    return result


arr1 = [1, 3, 5]
arr2 = [2, 4, 6]
print(merge(arr1, 3, arr2, 3))
```

**Output:** `[1, 2, 3, 4, 5, 6]`

### Find Kth Smallest Element in array

You have been given an array/list and a number k. You have to find the kth smallest number.

**Time Complexity:** O(n × k)

**Solution:**

```python
def kth_smallest(arr, n, k):
    # We only run selection sort for k passes
    for i in range(k):
        min_index = i

        # Find the smallest element in the unsorted part
        for j in range(i + 1, n):
            if arr[j] < arr[min_index]:
                min_index = j

        # Place it at correct position
        arr[i], arr[min_index] = arr[min_index], arr[i]

    return arr[k - 1]

arr = [7, 10, 4, 3, 20, 15]
print(kth_smallest(arr, len(arr), 2))
```

**Output:** `4`

### Find Inversions Using Selection Sort on array or list

You have a list of numbers that are not in order. You want to find the sum of the differences between the indices of pairs of numbers that are in the wrong order. A pair of numbers is considered to be in the wrong order if the smaller number comes after the larger number in the list.

**Solution:**

```python
def get_inversions(arr, n):
    inversion_sum = 0

    for i in range(n - 1):
        min_idx = i

        # Find the minimum element in the unsorted part
        for j in range(i + 1, n):
            if arr[j] < arr[min_idx]:
                min_idx = j

        # Swap only if needed (selection sort rule)
        if min_idx != i:
            inversion_sum += (min_idx - i)
            arr[i], arr[min_idx] = arr[min_idx], arr[i]

    return inversion_sum

arr = [3, 1, 2]
print(get_inversions(arr, len(arr)))
```

**Output:** `2`

### find Second Largest Number in array

You have been given a random integer array/list (ARR) of size N. You are required to find and return the second-largest element present in the array/list.

**Note:** All elements present in the array are unique.

**Solution:**

```python
def second_largest(arr, n):
    if n < 2:
        return -1    # or any error handling

    # First pass: largest element goes to end
    for j in range(n - 1):
        if arr[j] > arr[j + 1]:
            arr[j], arr[j + 1] = arr[j + 1], arr[j]

    # Second pass: second largest goes to second last position
    for j in range(n - 2):
        if arr[j] > arr[j + 1]:
            arr[j], arr[j + 1] = arr[j + 1], arr[j]

    # Second largest is now at index n-2
    return arr[n - 2]

arr = [5, 2, 9, 1, 6]
print(second_largest(arr, len(arr)))
```

**Output:** `6`

### Find and return the total number of pairs in the array/list which sum to num

You have been given a sorted integer array/list (ARR) and a number num. Find and return the total number of pairs in the array/list which sum to num.

**Note:** Given array/list cannot contain duplicate elements.

**Solution:**

```python
def pair_sum(arr, n, K):
    # Step: Count pairs using brute force
    count = 0
    for i in range(n):
        for j in range(i + 1, n):
            if arr[i] + arr[j] == K:
                count += 1

    return count

print(pair_sum([1, 2, 3, 4, 5], 5, 7))
```

**Output:** `2`

### Find and return the total number of pairs in the Unsorted array/list which sum to num

You have been given an unsorted integer array/list (ARR) and a number num. Sort, find and return the total number of pairs in the array/list which sum to num.

**Note:** Given array/list cannot contain duplicate elements.

**Solution:**

```python
def insertion_sort(arr, n):
    for i in range(1, n):
        key = arr[i]
        j = i - 1

        # Shift elements to the right
        while j >= 0 and arr[j] > key:
            arr[j + 1] = arr[j]
            j -= 1

        arr[j + 1] = key


def pair_sum(arr, n, K):
    # Step 1: Sort using ONLY insertion sort
    insertion_sort(arr, n)

    # Step 2: Count pairs using brute force
    count = 0
    for i in range(n):
        for j in range(i + 1, n):
            if arr[i] + arr[j] == K:
                count += 1

    return count

print(pair_sum([2, 4, 1, 5, 3], 5, 7))
```

**Output:** `2`
