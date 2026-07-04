export interface DsaQuestion {
  id: number;
  title: string;
  slug: string;
  difficulty: 'easy' | 'medium' | 'hard';
  category: string;
  companies: string[];
}

export const dsaQuestions: DsaQuestion[] = [
  {
    "id": 1,
    "title": "Find even or odd",
    "slug": "find-even-or-odd",
    "difficulty": "easy",
    "category": "1. Basics",
    "companies": [
      "Infosys",
      "Zomato",
      "Swiggy"
    ]
  },
  {
    "id": 2,
    "title": "Find last digit in a number",
    "slug": "find-last-digit-in-a-number",
    "difficulty": "easy",
    "category": "1. Basics",
    "companies": [
      "PhonePe",
      "Amazon",
      "Infosys"
    ]
  },
  {
    "id": 3,
    "title": "Count digits in a number",
    "slug": "count-digits-in-a-number",
    "difficulty": "easy",
    "category": "1. Basics",
    "companies": [
      "Google",
      "PhonePe"
    ]
  },
  {
    "id": 4,
    "title": "Reverse a number",
    "slug": "reverse-a-number",
    "difficulty": "easy",
    "category": "1. Basics",
    "companies": [
      "Amazon",
      "Adobe",
      "Swiggy"
    ]
  },
  {
    "id": 5,
    "title": "Find power of a number",
    "slug": "find-power-of-a-number",
    "difficulty": "easy",
    "category": "1. Basics",
    "companies": [
      "Google",
      "Infosys"
    ]
  },
  {
    "id": 6,
    "title": "GCD",
    "slug": "gcd",
    "difficulty": "easy",
    "category": "1. Basics",
    "companies": [
      "Google",
      "Razorpay"
    ]
  },
  {
    "id": 7,
    "title": "Print all divisors of a number",
    "slug": "print-all-divisors-of-a-number",
    "difficulty": "easy",
    "category": "1. Basics",
    "companies": [
      "Salesforce",
      "Microsoft"
    ]
  },
  {
    "id": 8,
    "title": "Prime number",
    "slug": "prime-number",
    "difficulty": "easy",
    "category": "1. Basics",
    "companies": [
      "Razorpay",
      "Flipkart",
      "Microsoft"
    ]
  },
  {
    "id": 9,
    "title": "Armstrong number",
    "slug": "armstrong-number",
    "difficulty": "easy",
    "category": "1. Basics",
    "companies": [
      "Zomato",
      "Adobe"
    ]
  },
  {
    "id": 10,
    "title": "Check palindrome of number",
    "slug": "check-palindrome-of-number",
    "difficulty": "easy",
    "category": "1. Basics",
    "companies": [
      "PhonePe",
      "Zomato"
    ]
  },
  {
    "id": 11,
    "title": "Square root of a number",
    "slug": "square-root-of-a-number",
    "difficulty": "easy",
    "category": "1. Basics",
    "companies": [
      "Flipkart",
      "Salesforce",
      "Microsoft"
    ]
  },
  {
    "id": 12,
    "title": "Perfect number",
    "slug": "perfect-number",
    "difficulty": "easy",
    "category": "1. Basics",
    "companies": [
      "Amazon",
      "Google"
    ]
  },
  {
    "id": 13,
    "title": "Find the maximum and minimum element in array",
    "slug": "find-the-maximum-and-minimum-element-in-array",
    "difficulty": "easy",
    "category": "2. Array",
    "companies": [
      "Google",
      "Flipkart"
    ]
  },
  {
    "id": 14,
    "title": "Find third largest element in array",
    "slug": "find-third-largest-element-in-array",
    "difficulty": "easy",
    "category": "2. Array",
    "companies": [
      "Swiggy",
      "Razorpay",
      "Zomato",
      "Flipkart"
    ]
  },
  {
    "id": 15,
    "title": "Search an element in array",
    "slug": "search-an-element-in-array",
    "difficulty": "easy",
    "category": "2. Array",
    "companies": [
      "Google",
      "Amazon",
      "Microsoft",
      "Flipkart"
    ]
  },
  {
    "id": 16,
    "title": "Find missing number in array",
    "slug": "find-missing-number-in-array",
    "difficulty": "easy",
    "category": "2. Array",
    "companies": [
      "Flipkart",
      "Infosys",
      "Adobe",
      "Microsoft"
    ]
  },
  {
    "id": 17,
    "title": "Find repeating number in array",
    "slug": "find-repeating-number-in-array",
    "difficulty": "easy",
    "category": "2. Array",
    "companies": [
      "Google",
      "Amazon",
      "Microsoft",
      "Flipkart"
    ]
  },
  {
    "id": 18,
    "title": "Sort an array of 0s, 1s and 2s",
    "slug": "sort-an-array-of-0s-1s-and-2s",
    "difficulty": "easy",
    "category": "2. Array",
    "companies": [
      "Flipkart",
      "Swiggy",
      "Adobe"
    ]
  },
  {
    "id": 19,
    "title": "Check if two arrays are equal or not",
    "slug": "check-if-two-arrays-are-equal-or-not",
    "difficulty": "easy",
    "category": "2. Array",
    "companies": [
      "Amazon",
      "Razorpay"
    ]
  },
  {
    "id": 20,
    "title": "Rotate the array by 1",
    "slug": "rotate-the-array-by-1",
    "difficulty": "easy",
    "category": "2. Array",
    "companies": [
      "TCS",
      "Microsoft"
    ]
  },
  {
    "id": 21,
    "title": "Rotate the array by k",
    "slug": "rotate-the-array-by-k",
    "difficulty": "easy",
    "category": "2. Array",
    "companies": [
      "Infosys",
      "Google",
      "Amazon",
      "PhonePe"
    ]
  },
  {
    "id": 22,
    "title": "Array subset of another array",
    "slug": "array-subset-of-another-array",
    "difficulty": "easy",
    "category": "2. Array",
    "companies": [
      "TCS",
      "Infosys",
      "Microsoft",
      "Zomato"
    ]
  },
  {
    "id": 23,
    "title": "Count frequency of elements in array",
    "slug": "count-frequency-of-elements-in-array",
    "difficulty": "easy",
    "category": "2. Array",
    "companies": [
      "Razorpay",
      "Salesforce",
      "Infosys",
      "Google"
    ]
  },
  {
    "id": 24,
    "title": "Find pair with given sum",
    "slug": "find-pair-with-given-sum",
    "difficulty": "easy",
    "category": "2. Array",
    "companies": [
      "Google",
      "Amazon",
      "Infosys"
    ]
  },
  {
    "id": 25,
    "title": "3 Sum",
    "slug": "3-sum",
    "difficulty": "easy",
    "category": "2. Array",
    "companies": [
      "Google",
      "Amazon"
    ]
  },
  {
    "id": 26,
    "title": "4 Sum",
    "slug": "4-sum",
    "difficulty": "easy",
    "category": "2. Array",
    "companies": [
      "Google",
      "Amazon"
    ]
  },
  {
    "id": 27,
    "title": "Find triplets with zero sum",
    "slug": "find-triplets-with-zero-sum",
    "difficulty": "easy",
    "category": "2. Array",
    "companies": [
      "Flipkart",
      "Zomato",
      "Microsoft"
    ]
  },
  {
    "id": 28,
    "title": "Find count of triplets",
    "slug": "find-count-of-triplets",
    "difficulty": "easy",
    "category": "2. Array",
    "companies": [
      "Flipkart",
      "Google"
    ]
  },
  {
    "id": 29,
    "title": "Union of two arrays",
    "slug": "union-of-two-arrays",
    "difficulty": "easy",
    "category": "2. Array",
    "companies": [
      "Adobe",
      "Flipkart"
    ]
  },
  {
    "id": 30,
    "title": "Intersection of two arrays",
    "slug": "intersection-of-two-arrays",
    "difficulty": "easy",
    "category": "2. Array",
    "companies": [
      "PhonePe",
      "Zomato"
    ]
  },
  {
    "id": 31,
    "title": "Remove duplicates from array",
    "slug": "remove-duplicates-from-array",
    "difficulty": "easy",
    "category": "2. Array",
    "companies": [
      "Microsoft",
      "Swiggy"
    ]
  },
  {
    "id": 32,
    "title": "kth element of 2 sorted arrays",
    "slug": "kth-element-of-2-sorted-arrays",
    "difficulty": "easy",
    "category": "2. Array",
    "companies": [
      "Zomato",
      "Google",
      "Swiggy",
      "Amazon"
    ]
  },
  {
    "id": 33,
    "title": "Length of longest subarray with sum k",
    "slug": "length-of-longest-subarray-with-sum-k",
    "difficulty": "easy",
    "category": "2. Array",
    "companies": [
      "Zomato",
      "Razorpay",
      "Flipkart",
      "Google"
    ]
  },
  {
    "id": 34,
    "title": "Trapping rain water",
    "slug": "trapping-rain-water",
    "difficulty": "easy",
    "category": "2. Array",
    "companies": [
      "PhonePe",
      "Infosys",
      "Zomato"
    ]
  },
  {
    "id": 35,
    "title": "Majority element",
    "slug": "majority-element",
    "difficulty": "easy",
    "category": "2. Array",
    "companies": [
      "TCS",
      "Microsoft",
      "Zomato",
      "Flipkart"
    ]
  },
  {
    "id": 36,
    "title": "Kadane's algo (super imp)",
    "slug": "kadane-s-algo-super-imp",
    "difficulty": "easy",
    "category": "2. Array",
    "companies": [
      "Razorpay",
      "Google"
    ]
  },
  {
    "id": 37,
    "title": "Count inversions",
    "slug": "count-inversions",
    "difficulty": "easy",
    "category": "2. Array",
    "companies": [
      "PhonePe",
      "Adobe",
      "Flipkart",
      "Amazon"
    ]
  },
  {
    "id": 38,
    "title": "Merge intervals",
    "slug": "merge-intervals",
    "difficulty": "easy",
    "category": "2. Array",
    "companies": [
      "Salesforce",
      "PhonePe"
    ]
  },
  {
    "id": 39,
    "title": "Maximum product subarray",
    "slug": "maximum-product-subarray",
    "difficulty": "easy",
    "category": "2. Array",
    "companies": [
      "PhonePe",
      "Google"
    ]
  },
  {
    "id": 40,
    "title": "Next permutation",
    "slug": "next-permutation",
    "difficulty": "easy",
    "category": "2. Array",
    "companies": [
      "Flipkart",
      "PhonePe"
    ]
  },
  {
    "id": 41,
    "title": "Sieve of Eratosthenes (Popular algo for prime numbers)",
    "slug": "sieve-of-eratosthenes-popular-algo-for-prime-numbers",
    "difficulty": "easy",
    "category": "2. Array",
    "companies": [
      "Google",
      "Infosys",
      "Adobe"
    ]
  },
  {
    "id": 42,
    "title": "Search in a matrix",
    "slug": "search-in-a-matrix",
    "difficulty": "easy",
    "category": "4. Matrix",
    "companies": [
      "Flipkart",
      "Google",
      "TCS"
    ]
  },
  {
    "id": 43,
    "title": "Rotate by 90 degree",
    "slug": "rotate-by-90-degree",
    "difficulty": "easy",
    "category": "4. Matrix",
    "companies": [
      "Salesforce",
      "Flipkart",
      "PhonePe"
    ]
  },
  {
    "id": 44,
    "title": "Maximum num of 1's row",
    "slug": "maximum-num-of-1-s-row",
    "difficulty": "easy",
    "category": "4. Matrix",
    "companies": [
      "Infosys",
      "PhonePe",
      "Flipkart",
      "Adobe"
    ]
  },
  {
    "id": 45,
    "title": "Left rotate matrix k times",
    "slug": "left-rotate-matrix-k-times",
    "difficulty": "easy",
    "category": "4. Matrix",
    "companies": [
      "Google",
      "Amazon",
      "Microsoft",
      "Flipkart"
    ]
  },
  {
    "id": 46,
    "title": "Print matrix in diagonal pattern",
    "slug": "print-matrix-in-diagonal-pattern",
    "difficulty": "easy",
    "category": "4. Matrix",
    "companies": [
      "Zomato",
      "Flipkart",
      "Google"
    ]
  },
  {
    "id": 47,
    "title": "Set matrix zeros",
    "slug": "set-matrix-zeros",
    "difficulty": "easy",
    "category": "4. Matrix",
    "companies": [
      "Google",
      "Zomato"
    ]
  },
  {
    "id": 48,
    "title": "Search in a sorted array",
    "slug": "search-in-a-sorted-array",
    "difficulty": "medium",
    "category": "5. Binary Search",
    "companies": [
      "PhonePe",
      "Amazon"
    ]
  },
  {
    "id": 49,
    "title": "Find floor and ceil in sorted array",
    "slug": "find-floor-and-ceil-in-sorted-array",
    "difficulty": "medium",
    "category": "5. Binary Search",
    "companies": [
      "Salesforce",
      "Flipkart"
    ]
  },
  {
    "id": 50,
    "title": "Find first and last occurrence of element in sorted array",
    "slug": "find-first-and-last-occurrence-of-element-in-sorted-array",
    "difficulty": "medium",
    "category": "5. Binary Search",
    "companies": [
      "Amazon",
      "Google",
      "Infosys",
      "PhonePe"
    ]
  },
  {
    "id": 51,
    "title": "Find missing num from 1 to N",
    "slug": "find-missing-num-from-1-to-n",
    "difficulty": "medium",
    "category": "5. Binary Search",
    "companies": [
      "Salesforce",
      "Infosys",
      "Google",
      "PhonePe"
    ]
  },
  {
    "id": 52,
    "title": "Find square root",
    "slug": "find-square-root",
    "difficulty": "medium",
    "category": "5. Binary Search",
    "companies": [
      "Adobe",
      "Microsoft"
    ]
  },
  {
    "id": 53,
    "title": "Search for element in infinite array",
    "slug": "search-for-element-in-infinite-array",
    "difficulty": "medium",
    "category": "5. Binary Search",
    "companies": [
      "Zomato",
      "Amazon",
      "Google",
      "Swiggy"
    ]
  },
  {
    "id": 54,
    "title": "Search element in sorted rotated array",
    "slug": "search-element-in-sorted-rotated-array",
    "difficulty": "medium",
    "category": "5. Binary Search",
    "companies": [
      "Google",
      "Infosys",
      "TCS",
      "Swiggy"
    ]
  },
  {
    "id": 55,
    "title": "Minimum element in sorted rotated array",
    "slug": "minimum-element-in-sorted-rotated-array",
    "difficulty": "medium",
    "category": "5. Binary Search",
    "companies": [
      "Razorpay",
      "Microsoft",
      "Salesforce",
      "Amazon"
    ]
  },
  {
    "id": 56,
    "title": "Number of times array is sorted",
    "slug": "number-of-times-array-is-sorted",
    "difficulty": "medium",
    "category": "5. Binary Search",
    "companies": [
      "PhonePe",
      "Adobe"
    ]
  },
  {
    "id": 57,
    "title": "Maximum element in sorted rotated array",
    "slug": "maximum-element-in-sorted-rotated-array",
    "difficulty": "medium",
    "category": "5. Binary Search",
    "companies": [
      "Swiggy",
      "PhonePe",
      "Google"
    ]
  },
  {
    "id": 58,
    "title": "Find the peak element",
    "slug": "find-the-peak-element",
    "difficulty": "medium",
    "category": "5. Binary Search",
    "companies": [
      "Zomato",
      "Adobe",
      "Razorpay",
      "TCS"
    ]
  },
  {
    "id": 59,
    "title": "Search element in biotonic array",
    "slug": "search-element-in-biotonic-array",
    "difficulty": "medium",
    "category": "5. Binary Search",
    "companies": [
      "Google",
      "Infosys"
    ]
  },
  {
    "id": 60,
    "title": "Find row with maximum number of 1s",
    "slug": "find-row-with-maximum-number-of-1s",
    "difficulty": "medium",
    "category": "5. Binary Search",
    "companies": [
      "Flipkart",
      "Swiggy",
      "Amazon"
    ]
  },
  {
    "id": 61,
    "title": "Search in row wise column wise sorted matrix",
    "slug": "search-in-row-wise-column-wise-sorted-matrix",
    "difficulty": "medium",
    "category": "5. Binary Search",
    "companies": [
      "Salesforce",
      "Google",
      "Zomato",
      "Swiggy"
    ]
  },
  {
    "id": 62,
    "title": "Search in sorted matrix II",
    "slug": "search-in-sorted-matrix-ii",
    "difficulty": "medium",
    "category": "5. Binary Search",
    "companies": [
      "Swiggy",
      "Flipkart"
    ]
  },
  {
    "id": 63,
    "title": "Find peak in sorted matrix",
    "slug": "find-peak-in-sorted-matrix",
    "difficulty": "medium",
    "category": "5. Binary Search",
    "companies": [
      "Swiggy",
      "Razorpay",
      "Adobe"
    ]
  },
  {
    "id": 64,
    "title": "Aggressive cows",
    "slug": "aggressive-cows",
    "difficulty": "medium",
    "category": "5. Binary Search",
    "companies": [
      "Zomato",
      "Google",
      "Razorpay"
    ]
  },
  {
    "id": 65,
    "title": "Allocate minimum pages",
    "slug": "allocate-minimum-pages",
    "difficulty": "medium",
    "category": "5. Binary Search",
    "companies": [
      "Infosys",
      "Adobe",
      "Microsoft",
      "Swiggy"
    ]
  },
  {
    "id": 66,
    "title": "Painter partition",
    "slug": "painter-partition",
    "difficulty": "medium",
    "category": "5. Binary Search",
    "companies": [
      "Google",
      "Amazon",
      "Swiggy",
      "Zomato"
    ]
  },
  {
    "id": 67,
    "title": "Split array largest sum",
    "slug": "split-array-largest-sum",
    "difficulty": "medium",
    "category": "5. Binary Search",
    "companies": [
      "Microsoft",
      "PhonePe",
      "Flipkart",
      "Razorpay"
    ]
  },
  {
    "id": 68,
    "title": "Minimum num of days to make m bouquets",
    "slug": "minimum-num-of-days-to-make-m-bouquets",
    "difficulty": "medium",
    "category": "5. Binary Search",
    "companies": [
      "Google",
      "Amazon"
    ]
  },
  {
    "id": 69,
    "title": "Capacity to ship packages within D days",
    "slug": "capacity-to-ship-packages-within-d-days",
    "difficulty": "medium",
    "category": "5. Binary Search",
    "companies": [
      "Microsoft",
      "PhonePe",
      "Infosys"
    ]
  },
  {
    "id": 70,
    "title": "Koko eating bananas",
    "slug": "koko-eating-bananas",
    "difficulty": "medium",
    "category": "5. Binary Search",
    "companies": [
      "Salesforce",
      "Microsoft",
      "Adobe",
      "Amazon"
    ]
  },
  {
    "id": 71,
    "title": "kth smallest number in matrix multiplication table",
    "slug": "kth-smallest-number-in-matrix-multiplication-table",
    "difficulty": "medium",
    "category": "5. Binary Search",
    "companies": [
      "Adobe",
      "Google"
    ]
  },
  {
    "id": 72,
    "title": "kth smallest pair distance",
    "slug": "kth-smallest-pair-distance",
    "difficulty": "medium",
    "category": "5. Binary Search",
    "companies": [
      "Google",
      "TCS",
      "Amazon",
      "Adobe"
    ]
  },
  {
    "id": 73,
    "title": "Ugly number II",
    "slug": "ugly-number-ii",
    "difficulty": "medium",
    "category": "5. Binary Search",
    "companies": [
      "Google",
      "Swiggy"
    ]
  },
  {
    "id": 74,
    "title": "Median of 2 sorted arrays",
    "slug": "median-of-2-sorted-arrays",
    "difficulty": "medium",
    "category": "5. Binary Search",
    "companies": [
      "TCS",
      "Adobe",
      "Salesforce",
      "PhonePe"
    ]
  },
  {
    "id": 75,
    "title": "Find smallest divisor given threshold",
    "slug": "find-smallest-divisor-given-threshold",
    "difficulty": "medium",
    "category": "5. Binary Search",
    "companies": [
      "Razorpay",
      "Google",
      "Amazon"
    ]
  },
  {
    "id": 76,
    "title": "Bubble sort",
    "slug": "bubble-sort",
    "difficulty": "easy",
    "category": "6. Sorting",
    "companies": [
      "Infosys",
      "Google",
      "Zomato"
    ]
  },
  {
    "id": 77,
    "title": "Selection sort",
    "slug": "selection-sort",
    "difficulty": "easy",
    "category": "6. Sorting",
    "companies": [
      "Amazon",
      "PhonePe",
      "Swiggy"
    ]
  },
  {
    "id": 78,
    "title": "Insertion sort",
    "slug": "insertion-sort",
    "difficulty": "easy",
    "category": "6. Sorting",
    "companies": [
      "Google",
      "TCS",
      "Flipkart",
      "Infosys"
    ]
  },
  {
    "id": 79,
    "title": "Merge sort",
    "slug": "merge-sort",
    "difficulty": "easy",
    "category": "6. Sorting",
    "companies": [
      "Adobe",
      "Google"
    ]
  },
  {
    "id": 80,
    "title": "Quick sort",
    "slug": "quick-sort",
    "difficulty": "easy",
    "category": "6. Sorting",
    "companies": [
      "Amazon",
      "PhonePe"
    ]
  },
  {
    "id": 81,
    "title": "Create, Insert, Delete Operations in LL",
    "slug": "create-insert-delete-operations-in-ll",
    "difficulty": "easy",
    "category": "7. Linked List",
    "companies": [
      "Adobe",
      "Infosys"
    ]
  },
  {
    "id": 82,
    "title": "Search for an element in LL",
    "slug": "search-for-an-element-in-ll",
    "difficulty": "easy",
    "category": "7. Linked List",
    "companies": [
      "Google",
      "Flipkart",
      "Adobe",
      "Zomato"
    ]
  },
  {
    "id": 83,
    "title": "Reverse a LL",
    "slug": "reverse-a-ll",
    "difficulty": "easy",
    "category": "7. Linked List",
    "companies": [
      "Flipkart",
      "TCS",
      "Infosys",
      "Salesforce"
    ]
  },
  {
    "id": 84,
    "title": "Check if LL is a Palindrome",
    "slug": "check-if-ll-is-a-palindrome",
    "difficulty": "easy",
    "category": "7. Linked List",
    "companies": [
      "Amazon",
      "Razorpay"
    ]
  },
  {
    "id": 85,
    "title": "Middle element of LL",
    "slug": "middle-element-of-ll",
    "difficulty": "easy",
    "category": "7. Linked List",
    "companies": [
      "Google",
      "TCS"
    ]
  },
  {
    "id": 86,
    "title": "Find the intersection point of Y LL",
    "slug": "find-the-intersection-point-of-y-ll",
    "difficulty": "easy",
    "category": "7. Linked List",
    "companies": [
      "Google",
      "TCS"
    ]
  },
  {
    "id": 87,
    "title": "Union and Intersection of LL",
    "slug": "union-and-intersection-of-ll",
    "difficulty": "easy",
    "category": "7. Linked List",
    "companies": [
      "Adobe",
      "Razorpay"
    ]
  },
  {
    "id": 88,
    "title": "Delete without head pointer",
    "slug": "delete-without-head-pointer",
    "difficulty": "easy",
    "category": "7. Linked List",
    "companies": [
      "Google",
      "Zomato",
      "TCS"
    ]
  },
  {
    "id": 89,
    "title": "Count pairs with given sum",
    "slug": "count-pairs-with-given-sum",
    "difficulty": "easy",
    "category": "7. Linked List",
    "companies": [
      "Google",
      "Amazon",
      "Swiggy"
    ]
  },
  {
    "id": 90,
    "title": "Reverse LL in groups of given size",
    "slug": "reverse-ll-in-groups-of-given-size",
    "difficulty": "easy",
    "category": "7. Linked List",
    "companies": [
      "Google",
      "PhonePe",
      "Salesforce",
      "Razorpay"
    ]
  },
  {
    "id": 91,
    "title": "Detect loop in LL",
    "slug": "detect-loop-in-ll",
    "difficulty": "easy",
    "category": "7. Linked List",
    "companies": [
      "Razorpay",
      "Flipkart",
      "Zomato",
      "Microsoft"
    ]
  },
  {
    "id": 92,
    "title": "Find length of loop in LL",
    "slug": "find-length-of-loop-in-ll",
    "difficulty": "easy",
    "category": "7. Linked List",
    "companies": [
      "Flipkart",
      "Microsoft",
      "Salesforce"
    ]
  },
  {
    "id": 93,
    "title": "Find the starting point of loop",
    "slug": "find-the-starting-point-of-loop",
    "difficulty": "easy",
    "category": "7. Linked List",
    "companies": [
      "Zomato",
      "Microsoft",
      "Amazon",
      "Salesforce"
    ]
  },
  {
    "id": 94,
    "title": "Remove the loop",
    "slug": "remove-the-loop",
    "difficulty": "easy",
    "category": "7. Linked List",
    "companies": [
      "Google",
      "Microsoft"
    ]
  },
  {
    "id": 95,
    "title": "Sort 0s, 1s, 2s in LL",
    "slug": "sort-0s-1s-2s-in-ll",
    "difficulty": "easy",
    "category": "7. Linked List",
    "companies": [
      "Google",
      "Amazon",
      "Salesforce",
      "TCS"
    ]
  },
  {
    "id": 96,
    "title": "Pairwise swap elements",
    "slug": "pairwise-swap-elements",
    "difficulty": "easy",
    "category": "7. Linked List",
    "companies": [
      "Razorpay",
      "Flipkart",
      "Microsoft"
    ]
  },
  {
    "id": 97,
    "title": "Merge k sorted LL",
    "slug": "merge-k-sorted-ll",
    "difficulty": "easy",
    "category": "7. Linked List",
    "companies": [
      "Zomato",
      "Google"
    ]
  },
  {
    "id": 98,
    "title": "Merge sort in LL",
    "slug": "merge-sort-in-ll",
    "difficulty": "easy",
    "category": "7. Linked List",
    "companies": [
      "Swiggy",
      "Flipkart",
      "Zomato",
      "Razorpay"
    ]
  },
  {
    "id": 99,
    "title": "Quick sort in LL",
    "slug": "quick-sort-in-ll",
    "difficulty": "easy",
    "category": "7. Linked List",
    "companies": [
      "Flipkart",
      "Infosys",
      "Microsoft",
      "Razorpay"
    ]
  },
  {
    "id": 100,
    "title": "Remove occurrence of duplicates in sorted & unsorted LL",
    "slug": "remove-occurrence-of-duplicates-in-sorted-unsorted-ll",
    "difficulty": "easy",
    "category": "7. Linked List",
    "companies": [
      "Microsoft",
      "Salesforce"
    ]
  },
  {
    "id": 101,
    "title": "Segregate even and odd nodes in LL",
    "slug": "segregate-even-and-odd-nodes-in-ll",
    "difficulty": "easy",
    "category": "7. Linked List",
    "companies": [
      "PhonePe",
      "Flipkart"
    ]
  },
  {
    "id": 102,
    "title": "Add 1 to a number represented as LL",
    "slug": "add-1-to-a-number-represented-as-ll",
    "difficulty": "easy",
    "category": "7. Linked List",
    "companies": [
      "Infosys",
      "Flipkart",
      "Amazon",
      "Zomato"
    ]
  },
  {
    "id": 103,
    "title": "Add 2 numbers represented as LL",
    "slug": "add-2-numbers-represented-as-ll",
    "difficulty": "easy",
    "category": "7. Linked List",
    "companies": [
      "Google",
      "PhonePe",
      "Adobe"
    ]
  },
  {
    "id": 104,
    "title": "Subtraction on LL",
    "slug": "subtraction-on-ll",
    "difficulty": "easy",
    "category": "7. Linked List",
    "companies": [
      "Adobe",
      "Google",
      "Salesforce"
    ]
  },
  {
    "id": 105,
    "title": "Rotate LL",
    "slug": "rotate-ll",
    "difficulty": "easy",
    "category": "7. Linked List",
    "companies": [
      "Adobe",
      "Zomato"
    ]
  },
  {
    "id": 106,
    "title": "Flattening a LL",
    "slug": "flattening-a-ll",
    "difficulty": "easy",
    "category": "7. Linked List",
    "companies": [
      "Adobe",
      "PhonePe",
      "Zomato",
      "TCS"
    ]
  },
  {
    "id": 107,
    "title": "Delete nodes having greater value on right",
    "slug": "delete-nodes-having-greater-value-on-right",
    "difficulty": "easy",
    "category": "7. Linked List",
    "companies": [
      "Flipkart",
      "Amazon",
      "Adobe",
      "Zomato"
    ]
  },
  {
    "id": 108,
    "title": "Delete N nodes after M nodes",
    "slug": "delete-n-nodes-after-m-nodes",
    "difficulty": "easy",
    "category": "7. Linked List",
    "companies": [
      "Google",
      "PhonePe",
      "Salesforce"
    ]
  },
  {
    "id": 109,
    "title": "Delete all occurrence of node",
    "slug": "delete-all-occurrence-of-node",
    "difficulty": "easy",
    "category": "7. Linked List",
    "companies": [
      "PhonePe",
      "Razorpay",
      "Zomato",
      "Flipkart"
    ]
  },
  {
    "id": 110,
    "title": "Clone a LL",
    "slug": "clone-a-ll",
    "difficulty": "easy",
    "category": "7. Linked List",
    "companies": [
      "Flipkart",
      "Razorpay",
      "Adobe",
      "Microsoft"
    ]
  },
  {
    "id": 111,
    "title": "Length of longest palindrome in LL",
    "slug": "length-of-longest-palindrome-in-ll",
    "difficulty": "easy",
    "category": "7. Linked List",
    "companies": [
      "Infosys",
      "Flipkart",
      "Google"
    ]
  },
  {
    "id": 112,
    "title": "Insert, Delete, Reverse DLL",
    "slug": "insert-delete-reverse-dll",
    "difficulty": "easy",
    "category": "7. Linked List",
    "companies": [
      "Razorpay",
      "Google",
      "Salesforce",
      "Adobe"
    ]
  },
  {
    "id": 113,
    "title": "Pairs with given sum in DLL",
    "slug": "pairs-with-given-sum-in-dll",
    "difficulty": "easy",
    "category": "7. Linked List",
    "companies": [
      "Infosys",
      "Zomato",
      "PhonePe",
      "Google"
    ]
  },
  {
    "id": 114,
    "title": "Implement 2 stack using array",
    "slug": "implement-2-stack-using-array",
    "difficulty": "medium",
    "category": "8. Stack",
    "companies": [
      "Google",
      "Amazon",
      "Zomato"
    ]
  },
  {
    "id": 115,
    "title": "Check for balanced parenthesis",
    "slug": "check-for-balanced-parenthesis",
    "difficulty": "medium",
    "category": "8. Stack",
    "companies": [
      "Razorpay",
      "Salesforce"
    ]
  },
  {
    "id": 116,
    "title": "Get min from stack in O(1) space and time",
    "slug": "get-min-from-stack-in-o-1-space-and-time",
    "difficulty": "medium",
    "category": "8. Stack",
    "companies": [
      "PhonePe",
      "Razorpay",
      "Amazon",
      "Google"
    ]
  },
  {
    "id": 117,
    "title": "Next greater element",
    "slug": "next-greater-element",
    "difficulty": "medium",
    "category": "8. Stack",
    "companies": [
      "PhonePe",
      "Google",
      "Microsoft",
      "Infosys"
    ]
  },
  {
    "id": 118,
    "title": "Next greater element II",
    "slug": "next-greater-element-ii",
    "difficulty": "medium",
    "category": "8. Stack",
    "companies": [
      "Swiggy",
      "TCS",
      "Infosys",
      "Razorpay"
    ]
  },
  {
    "id": 119,
    "title": "Next smallest element on left",
    "slug": "next-smallest-element-on-left",
    "difficulty": "medium",
    "category": "8. Stack",
    "companies": [
      "PhonePe",
      "Google",
      "Flipkart",
      "Amazon"
    ]
  },
  {
    "id": 120,
    "title": "Next smallest element on right",
    "slug": "next-smallest-element-on-right",
    "difficulty": "medium",
    "category": "8. Stack",
    "companies": [
      "Zomato",
      "Salesforce",
      "Adobe",
      "Google"
    ]
  },
  {
    "id": 121,
    "title": "Stock span problem",
    "slug": "stock-span-problem",
    "difficulty": "medium",
    "category": "8. Stack",
    "companies": [
      "Google",
      "Amazon",
      "Zomato"
    ]
  },
  {
    "id": 122,
    "title": "Trapping rainwater",
    "slug": "trapping-rainwater",
    "difficulty": "medium",
    "category": "8. Stack",
    "companies": [
      "Google",
      "Flipkart",
      "Adobe"
    ]
  },
  {
    "id": 123,
    "title": "Maximum rectangular area on histogram",
    "slug": "maximum-rectangular-area-on-histogram",
    "difficulty": "medium",
    "category": "8. Stack",
    "companies": [
      "Flipkart",
      "Microsoft",
      "Amazon",
      "Adobe"
    ]
  },
  {
    "id": 124,
    "title": "Max rectangle",
    "slug": "max-rectangle",
    "difficulty": "medium",
    "category": "8. Stack",
    "companies": [
      "Razorpay",
      "Infosys"
    ]
  },
  {
    "id": 125,
    "title": "Infix to postfix",
    "slug": "infix-to-postfix",
    "difficulty": "medium",
    "category": "8. Stack",
    "companies": [
      "Microsoft",
      "PhonePe"
    ]
  },
  {
    "id": 126,
    "title": "Evaluation of postfix expression",
    "slug": "evaluation-of-postfix-expression",
    "difficulty": "medium",
    "category": "8. Stack",
    "companies": [
      "Infosys",
      "Amazon",
      "Adobe",
      "Google"
    ]
  },
  {
    "id": 127,
    "title": "Prefix to postfix",
    "slug": "prefix-to-postfix",
    "difficulty": "medium",
    "category": "8. Stack",
    "companies": [
      "Microsoft",
      "Amazon",
      "Swiggy",
      "Infosys"
    ]
  },
  {
    "id": 128,
    "title": "Arithmetic expression evaluation",
    "slug": "arithmetic-expression-evaluation",
    "difficulty": "medium",
    "category": "8. Stack",
    "companies": [
      "Amazon",
      "Razorpay"
    ]
  },
  {
    "id": 129,
    "title": "Insert at bottom of stack",
    "slug": "insert-at-bottom-of-stack",
    "difficulty": "medium",
    "category": "8. Stack",
    "companies": [
      "Microsoft",
      "Amazon"
    ]
  },
  {
    "id": 130,
    "title": "Reverse a stack",
    "slug": "reverse-a-stack",
    "difficulty": "medium",
    "category": "8. Stack",
    "companies": [
      "Salesforce",
      "Razorpay",
      "Microsoft"
    ]
  },
  {
    "id": 131,
    "title": "Sort stack",
    "slug": "sort-stack",
    "difficulty": "medium",
    "category": "8. Stack",
    "companies": [
      "Google",
      "Razorpay",
      "PhonePe"
    ]
  },
  {
    "id": 132,
    "title": "Celebrity problem",
    "slug": "celebrity-problem",
    "difficulty": "medium",
    "category": "8. Stack",
    "companies": [
      "Flipkart",
      "Infosys",
      "Microsoft",
      "Swiggy"
    ]
  },
  {
    "id": 133,
    "title": "Restrictive candy crush",
    "slug": "restrictive-candy-crush",
    "difficulty": "medium",
    "category": "8. Stack",
    "companies": [
      "Google",
      "Infosys"
    ]
  },
  {
    "id": 134,
    "title": "Count the reversals",
    "slug": "count-the-reversals",
    "difficulty": "medium",
    "category": "8. Stack",
    "companies": [
      "Razorpay",
      "Flipkart"
    ]
  },
  {
    "id": 135,
    "title": "Implement queue using linkedlist",
    "slug": "implement-queue-using-linkedlist",
    "difficulty": "medium",
    "category": "9. Queue",
    "companies": [
      "PhonePe",
      "Amazon",
      "Adobe"
    ]
  },
  {
    "id": 136,
    "title": "Implement queue using stack (super imp)",
    "slug": "implement-queue-using-stack-super-imp",
    "difficulty": "medium",
    "category": "9. Queue",
    "companies": [
      "PhonePe",
      "Infosys"
    ]
  },
  {
    "id": 137,
    "title": "Implement stack using queue (super imp)",
    "slug": "implement-stack-using-queue-super-imp",
    "difficulty": "medium",
    "category": "9. Queue",
    "companies": [
      "Amazon",
      "Infosys"
    ]
  },
  {
    "id": 138,
    "title": "Reverse a queue",
    "slug": "reverse-a-queue",
    "difficulty": "medium",
    "category": "9. Queue",
    "companies": [
      "PhonePe",
      "TCS",
      "Google",
      "Flipkart"
    ]
  },
  {
    "id": 139,
    "title": "Circular tour",
    "slug": "circular-tour",
    "difficulty": "medium",
    "category": "9. Queue",
    "companies": [
      "TCS",
      "PhonePe",
      "Google"
    ]
  },
  {
    "id": 140,
    "title": "First non repeating char in stream",
    "slug": "first-non-repeating-char-in-stream",
    "difficulty": "medium",
    "category": "9. Queue",
    "companies": [
      "Amazon",
      "Zomato"
    ]
  },
  {
    "id": 141,
    "title": "Reverse first k elements in queue",
    "slug": "reverse-first-k-elements-in-queue",
    "difficulty": "medium",
    "category": "9. Queue",
    "companies": [
      "Microsoft",
      "Amazon"
    ]
  },
  {
    "id": 142,
    "title": "LRU Cache (super imp)",
    "slug": "lru-cache-super-imp",
    "difficulty": "medium",
    "category": "9. Queue",
    "companies": [
      "PhonePe",
      "Flipkart",
      "Salesforce"
    ]
  },
  {
    "id": 143,
    "title": "Minimum cost of ropes",
    "slug": "minimum-cost-of-ropes",
    "difficulty": "medium",
    "category": "9. Queue",
    "companies": [
      "Zomato",
      "Flipkart",
      "Microsoft",
      "Salesforce"
    ]
  },
  {
    "id": 144,
    "title": "Nearly sorted",
    "slug": "nearly-sorted",
    "difficulty": "medium",
    "category": "9. Queue",
    "companies": [
      "Flipkart",
      "PhonePe"
    ]
  },
  {
    "id": 145,
    "title": "PreOrder Traversal",
    "slug": "preorder-traversal",
    "difficulty": "medium",
    "category": "10. Tree",
    "companies": [
      "Zomato",
      "Google"
    ]
  },
  {
    "id": 146,
    "title": "InOrder Traversal",
    "slug": "inorder-traversal",
    "difficulty": "medium",
    "category": "10. Tree",
    "companies": [
      "Microsoft",
      "Zomato",
      "Salesforce"
    ]
  },
  {
    "id": 147,
    "title": "PostOrder Traversal",
    "slug": "postorder-traversal",
    "difficulty": "medium",
    "category": "10. Tree",
    "companies": [
      "Amazon",
      "PhonePe",
      "Razorpay"
    ]
  },
  {
    "id": 148,
    "title": "Level Order Traversal",
    "slug": "level-order-traversal",
    "difficulty": "medium",
    "category": "10. Tree",
    "companies": [
      "Microsoft",
      "Zomato",
      "Salesforce",
      "Infosys"
    ]
  },
  {
    "id": 149,
    "title": "Boundary Traversal",
    "slug": "boundary-traversal",
    "difficulty": "medium",
    "category": "10. Tree",
    "companies": [
      "Flipkart",
      "PhonePe",
      "Salesforce",
      "Google"
    ]
  },
  {
    "id": 150,
    "title": "Vertical Traversal",
    "slug": "vertical-traversal",
    "difficulty": "medium",
    "category": "10. Tree",
    "companies": [
      "Zomato",
      "Google"
    ]
  },
  {
    "id": 151,
    "title": "Top View of BT",
    "slug": "top-view-of-bt",
    "difficulty": "medium",
    "category": "10. Tree",
    "companies": [
      "Flipkart",
      "Microsoft"
    ]
  },
  {
    "id": 152,
    "title": "Bottom View of BT",
    "slug": "bottom-view-of-bt",
    "difficulty": "medium",
    "category": "10. Tree",
    "companies": [
      "Salesforce",
      "Flipkart",
      "PhonePe",
      "Microsoft"
    ]
  },
  {
    "id": 153,
    "title": "Left View of BT",
    "slug": "left-view-of-bt",
    "difficulty": "medium",
    "category": "10. Tree",
    "companies": [
      "TCS",
      "Flipkart",
      "Razorpay",
      "Google"
    ]
  },
  {
    "id": 154,
    "title": "Right View of BT",
    "slug": "right-view-of-bt",
    "difficulty": "medium",
    "category": "10. Tree",
    "companies": [
      "Razorpay",
      "Google",
      "Zomato",
      "Flipkart"
    ]
  },
  {
    "id": 155,
    "title": "Diagonal Traversal",
    "slug": "diagonal-traversal",
    "difficulty": "medium",
    "category": "10. Tree",
    "companies": [
      "Zomato",
      "Microsoft",
      "TCS",
      "Razorpay"
    ]
  },
  {
    "id": 156,
    "title": "Insert node in a tree",
    "slug": "insert-node-in-a-tree",
    "difficulty": "medium",
    "category": "10. Tree",
    "companies": [
      "Amazon",
      "Flipkart",
      "Microsoft",
      "TCS"
    ]
  },
  {
    "id": 157,
    "title": "Height of the tree",
    "slug": "height-of-the-tree",
    "difficulty": "medium",
    "category": "10. Tree",
    "companies": [
      "TCS",
      "Microsoft",
      "Flipkart",
      "Google"
    ]
  },
  {
    "id": 158,
    "title": "Diameter of the tree",
    "slug": "diameter-of-the-tree",
    "difficulty": "medium",
    "category": "10. Tree",
    "companies": [
      "PhonePe",
      "Salesforce",
      "Zomato"
    ]
  },
  {
    "id": 159,
    "title": "Check if 2 trees are identical",
    "slug": "check-if-2-trees-are-identical",
    "difficulty": "medium",
    "category": "10. Tree",
    "companies": [
      "TCS",
      "Microsoft",
      "Zomato",
      "Adobe"
    ]
  },
  {
    "id": 160,
    "title": "Check if subtree",
    "slug": "check-if-subtree",
    "difficulty": "medium",
    "category": "10. Tree",
    "companies": [
      "Swiggy",
      "Razorpay",
      "Salesforce",
      "Infosys"
    ]
  },
  {
    "id": 161,
    "title": "Check for balanced tree",
    "slug": "check-for-balanced-tree",
    "difficulty": "medium",
    "category": "10. Tree",
    "companies": [
      "Microsoft",
      "Zomato",
      "PhonePe",
      "Salesforce"
    ]
  },
  {
    "id": 162,
    "title": "Lowest common Ancestor in BT",
    "slug": "lowest-common-ancestor-in-bt",
    "difficulty": "medium",
    "category": "10. Tree",
    "companies": [
      "Google",
      "Adobe",
      "Swiggy",
      "Zomato"
    ]
  },
  {
    "id": 163,
    "title": "Sum tree",
    "slug": "sum-tree",
    "difficulty": "medium",
    "category": "10. Tree",
    "companies": [
      "PhonePe",
      "Swiggy",
      "TCS"
    ]
  },
  {
    "id": 164,
    "title": "Symmetric tree",
    "slug": "symmetric-tree",
    "difficulty": "medium",
    "category": "10. Tree",
    "companies": [
      "Salesforce",
      "Google",
      "PhonePe",
      "TCS"
    ]
  },
  {
    "id": 165,
    "title": "Mirror of a tree",
    "slug": "mirror-of-a-tree",
    "difficulty": "medium",
    "category": "10. Tree",
    "companies": [
      "Google",
      "Amazon",
      "PhonePe"
    ]
  },
  {
    "id": 166,
    "title": "Check if isomorphic",
    "slug": "check-if-isomorphic",
    "difficulty": "medium",
    "category": "10. Tree",
    "companies": [
      "Zomato",
      "Adobe"
    ]
  },
  {
    "id": 167,
    "title": "Root to leaf paths",
    "slug": "root-to-leaf-paths",
    "difficulty": "medium",
    "category": "10. Tree",
    "companies": [
      "Microsoft",
      "Amazon",
      "Swiggy",
      "Flipkart"
    ]
  },
  {
    "id": 168,
    "title": "Root to leaf path sum",
    "slug": "root-to-leaf-path-sum",
    "difficulty": "medium",
    "category": "10. Tree",
    "companies": [
      "PhonePe",
      "Microsoft"
    ]
  },
  {
    "id": 169,
    "title": "Maximum path sum from any node",
    "slug": "maximum-path-sum-from-any-node",
    "difficulty": "medium",
    "category": "10. Tree",
    "companies": [
      "Microsoft",
      "Swiggy",
      "PhonePe"
    ]
  },
  {
    "id": 170,
    "title": "K Sum Paths",
    "slug": "k-sum-paths",
    "difficulty": "medium",
    "category": "10. Tree",
    "companies": [
      "Google",
      "PhonePe",
      "Salesforce",
      "Amazon"
    ]
  },
  {
    "id": 171,
    "title": "Nodes at given distance",
    "slug": "nodes-at-given-distance",
    "difficulty": "medium",
    "category": "10. Tree",
    "companies": [
      "PhonePe",
      "Infosys",
      "Zomato",
      "Microsoft"
    ]
  },
  {
    "id": 172,
    "title": "Range sum of BST",
    "slug": "range-sum-of-bst",
    "difficulty": "medium",
    "category": "10. Tree",
    "companies": [
      "Swiggy",
      "Zomato"
    ]
  },
  {
    "id": 173,
    "title": "Minimum distance between 2 nodes",
    "slug": "minimum-distance-between-2-nodes",
    "difficulty": "medium",
    "category": "10. Tree",
    "companies": [
      "Amazon",
      "Adobe",
      "Google",
      "Infosys"
    ]
  },
  {
    "id": 174,
    "title": "Maximum distance between node and ancestor",
    "slug": "maximum-distance-between-node-and-ancestor",
    "difficulty": "medium",
    "category": "10. Tree",
    "companies": [
      "Infosys",
      "Flipkart",
      "Zomato"
    ]
  },
  {
    "id": 175,
    "title": "Min time to burn a tree",
    "slug": "min-time-to-burn-a-tree",
    "difficulty": "medium",
    "category": "10. Tree",
    "companies": [
      "Google",
      "Amazon",
      "Infosys"
    ]
  },
  {
    "id": 176,
    "title": "Insert a node in BST",
    "slug": "insert-a-node-in-bst",
    "difficulty": "medium",
    "category": "10. Tree",
    "companies": [
      "Flipkart",
      "Microsoft"
    ]
  },
  {
    "id": 177,
    "title": "Search a value in BST",
    "slug": "search-a-value-in-bst",
    "difficulty": "medium",
    "category": "10. Tree",
    "companies": [
      "TCS",
      "PhonePe"
    ]
  },
  {
    "id": 178,
    "title": "Find minimum and maximum in BST",
    "slug": "find-minimum-and-maximum-in-bst",
    "difficulty": "medium",
    "category": "10. Tree",
    "companies": [
      "Salesforce",
      "Swiggy"
    ]
  },
  {
    "id": 179,
    "title": "Find the Kth largest element/kth Smallest in BST",
    "slug": "find-the-kth-largest-element-kth-smallest-in-bst",
    "difficulty": "medium",
    "category": "10. Tree",
    "companies": [
      "Infosys",
      "Flipkart",
      "Salesforce"
    ]
  },
  {
    "id": 180,
    "title": "Check for BST",
    "slug": "check-for-bst",
    "difficulty": "medium",
    "category": "10. Tree",
    "companies": [
      "Amazon",
      "Adobe",
      "Zomato",
      "Flipkart"
    ]
  },
  {
    "id": 181,
    "title": "Find the closest element in BST",
    "slug": "find-the-closest-element-in-bst",
    "difficulty": "medium",
    "category": "10. Tree",
    "companies": [
      "Zomato",
      "Google",
      "Amazon"
    ]
  },
  {
    "id": 182,
    "title": "Count BST nodes in the given range",
    "slug": "count-bst-nodes-in-the-given-range",
    "difficulty": "medium",
    "category": "10. Tree",
    "companies": [
      "Microsoft",
      "Google",
      "Infosys"
    ]
  },
  {
    "id": 183,
    "title": "Largest BST in BT",
    "slug": "largest-bst-in-bt",
    "difficulty": "medium",
    "category": "10. Tree",
    "companies": [
      "Infosys",
      "Google"
    ]
  },
  {
    "id": 184,
    "title": "Lowest Common Ancestor in BST",
    "slug": "lowest-common-ancestor-in-bst",
    "difficulty": "medium",
    "category": "10. Tree",
    "companies": [
      "Google",
      "TCS"
    ]
  },
  {
    "id": 185,
    "title": "Merge two BST",
    "slug": "merge-two-bst",
    "difficulty": "medium",
    "category": "10. Tree",
    "companies": [
      "Amazon",
      "Google"
    ]
  },
  {
    "id": 186,
    "title": "Inorder successor and predecessor",
    "slug": "inorder-successor-and-predecessor",
    "difficulty": "medium",
    "category": "10. Tree",
    "companies": [
      "Adobe",
      "Razorpay"
    ]
  },
  {
    "id": 187,
    "title": "Populate inorder successor for all nodes",
    "slug": "populate-inorder-successor-for-all-nodes",
    "difficulty": "medium",
    "category": "10. Tree",
    "companies": [
      "Flipkart",
      "Microsoft",
      "Salesforce",
      "Amazon"
    ]
  },
  {
    "id": 188,
    "title": "BST to greater sum tree",
    "slug": "bst-to-greater-sum-tree",
    "difficulty": "medium",
    "category": "10. Tree",
    "companies": [
      "Zomato",
      "TCS",
      "Salesforce",
      "Amazon"
    ]
  },
  {
    "id": 189,
    "title": "Delete given node from BST",
    "slug": "delete-given-node-from-bst",
    "difficulty": "medium",
    "category": "10. Tree",
    "companies": [
      "Infosys",
      "Swiggy",
      "Flipkart",
      "PhonePe"
    ]
  },
  {
    "id": 190,
    "title": "Construct Binary Tree from Preorder and Inorder Traversal",
    "slug": "construct-binary-tree-from-preorder-and-inorder-traversal",
    "difficulty": "medium",
    "category": "10. Tree",
    "companies": [
      "Google",
      "Amazon",
      "PhonePe",
      "Microsoft"
    ]
  },
  {
    "id": 191,
    "title": "Construct Binary Tree from Inorder and Postorder Traversal",
    "slug": "construct-binary-tree-from-inorder-and-postorder-traversal",
    "difficulty": "medium",
    "category": "10. Tree",
    "companies": [
      "TCS",
      "Zomato",
      "Microsoft",
      "PhonePe"
    ]
  },
  {
    "id": 192,
    "title": "Construct BST from given preorder traversal",
    "slug": "construct-bst-from-given-preorder-traversal",
    "difficulty": "medium",
    "category": "10. Tree",
    "companies": [
      "Google",
      "Amazon"
    ]
  },
  {
    "id": 193,
    "title": "Construct BT from parent array",
    "slug": "construct-bt-from-parent-array",
    "difficulty": "medium",
    "category": "10. Tree",
    "companies": [
      "Flipkart",
      "Amazon",
      "Google"
    ]
  },
  {
    "id": 194,
    "title": "Serialize and deserialize BT",
    "slug": "serialize-and-deserialize-bt",
    "difficulty": "medium",
    "category": "10. Tree",
    "companies": [
      "Zomato",
      "Razorpay",
      "Flipkart",
      "PhonePe"
    ]
  },
  {
    "id": 195,
    "title": "Largest subtree sum in a tree",
    "slug": "largest-subtree-sum-in-a-tree",
    "difficulty": "medium",
    "category": "10. Tree",
    "companies": [
      "PhonePe",
      "Flipkart",
      "Amazon",
      "Swiggy"
    ]
  },
  {
    "id": 196,
    "title": "Maximum sum of non adjacent nodes",
    "slug": "maximum-sum-of-non-adjacent-nodes",
    "difficulty": "medium",
    "category": "10. Tree",
    "companies": [
      "Adobe",
      "Flipkart"
    ]
  },
  {
    "id": 197,
    "title": "Duplicate subtree",
    "slug": "duplicate-subtree",
    "difficulty": "medium",
    "category": "10. Tree",
    "companies": [
      "Amazon",
      "Google"
    ]
  },
  {
    "id": 198,
    "title": "Flatten BT to linked list",
    "slug": "flatten-bt-to-linked-list",
    "difficulty": "medium",
    "category": "10. Tree",
    "companies": [
      "Google",
      "PhonePe",
      "TCS",
      "Amazon"
    ]
  },
  {
    "id": 199,
    "title": "Maximum sum subarray of size k",
    "slug": "maximum-sum-subarray-of-size-k",
    "difficulty": "medium",
    "category": "11. Sliding Window",
    "companies": [
      "Swiggy",
      "PhonePe",
      "Zomato",
      "Razorpay"
    ]
  },
  {
    "id": 200,
    "title": "Count distinct element in every window",
    "slug": "count-distinct-element-in-every-window",
    "difficulty": "medium",
    "category": "11. Sliding Window",
    "companies": [
      "Infosys",
      "Salesforce"
    ]
  },
  {
    "id": 201,
    "title": "First negative integer in every window of size k",
    "slug": "first-negative-integer-in-every-window-of-size-k",
    "difficulty": "medium",
    "category": "11. Sliding Window",
    "companies": [
      "Google",
      "TCS",
      "PhonePe",
      "Salesforce"
    ]
  },
  {
    "id": 202,
    "title": "Maximum of all subarray of size k",
    "slug": "maximum-of-all-subarray-of-size-k",
    "difficulty": "medium",
    "category": "11. Sliding Window",
    "companies": [
      "Google",
      "Adobe",
      "Amazon",
      "PhonePe"
    ]
  },
  {
    "id": 203,
    "title": "Count substring of length k with k-1 distinct elements",
    "slug": "count-substring-of-length-k-with-k-1-distinct-elements",
    "difficulty": "medium",
    "category": "11. Sliding Window",
    "companies": [
      "Microsoft",
      "PhonePe",
      "Flipkart"
    ]
  },
  {
    "id": 204,
    "title": "Maximum of minimum for every window",
    "slug": "maximum-of-minimum-for-every-window",
    "difficulty": "medium",
    "category": "11. Sliding Window",
    "companies": [
      "Google",
      "Amazon",
      "Adobe"
    ]
  },
  {
    "id": 205,
    "title": "Subarray with given sum",
    "slug": "subarray-with-given-sum",
    "difficulty": "medium",
    "category": "11. Sliding Window",
    "companies": [
      "Zomato",
      "Microsoft",
      "Flipkart"
    ]
  },
  {
    "id": 206,
    "title": "Longest subarray with given sum k",
    "slug": "longest-subarray-with-given-sum-k",
    "difficulty": "medium",
    "category": "11. Sliding Window",
    "companies": [
      "Salesforce",
      "Adobe",
      "PhonePe"
    ]
  },
  {
    "id": 207,
    "title": "Subarray with 0 sum",
    "slug": "subarray-with-0-sum",
    "difficulty": "medium",
    "category": "11. Sliding Window",
    "companies": [
      "Amazon",
      "TCS"
    ]
  },
  {
    "id": 208,
    "title": "Smallest window of distinct elements",
    "slug": "smallest-window-of-distinct-elements",
    "difficulty": "medium",
    "category": "11. Sliding Window",
    "companies": [
      "Google",
      "Adobe",
      "Razorpay"
    ]
  },
  {
    "id": 209,
    "title": "Smallest window containing 0,1,2",
    "slug": "smallest-window-containing-0-1-2",
    "difficulty": "medium",
    "category": "11. Sliding Window",
    "companies": [
      "Infosys",
      "Razorpay",
      "TCS"
    ]
  },
  {
    "id": 210,
    "title": "Smallest window in string containing all chars of another string",
    "slug": "smallest-window-in-string-containing-all-chars-of-another-string",
    "difficulty": "medium",
    "category": "11. Sliding Window",
    "companies": [
      "Google",
      "Amazon"
    ]
  },
  {
    "id": 211,
    "title": "Length of longest substring",
    "slug": "length-of-longest-substring",
    "difficulty": "medium",
    "category": "11. Sliding Window",
    "companies": [
      "Flipkart",
      "Salesforce",
      "Google"
    ]
  },
  {
    "id": 212,
    "title": "Largest subarray of 0s and 1s",
    "slug": "largest-subarray-of-0s-and-1s",
    "difficulty": "medium",
    "category": "11. Sliding Window",
    "companies": [
      "Adobe",
      "Flipkart",
      "Microsoft",
      "Salesforce"
    ]
  },
  {
    "id": 213,
    "title": "Count of anagram occurrence",
    "slug": "count-of-anagram-occurrence",
    "difficulty": "medium",
    "category": "11. Sliding Window",
    "companies": [
      "Google",
      "Razorpay"
    ]
  },
  {
    "id": 214,
    "title": "Max consecutive ones III",
    "slug": "max-consecutive-ones-iii",
    "difficulty": "medium",
    "category": "11. Sliding Window",
    "companies": [
      "Microsoft",
      "Salesforce",
      "TCS"
    ]
  },
  {
    "id": 215,
    "title": "Fruit into basket",
    "slug": "fruit-into-basket",
    "difficulty": "medium",
    "category": "11. Sliding Window",
    "companies": [
      "Google",
      "Zomato",
      "Salesforce"
    ]
  },
  {
    "id": 216,
    "title": "Count number of nice subarrays",
    "slug": "count-number-of-nice-subarrays",
    "difficulty": "medium",
    "category": "11. Sliding Window",
    "companies": [
      "Infosys",
      "Google",
      "Amazon",
      "TCS"
    ]
  },
  {
    "id": 217,
    "title": "Longest repeating char replacement",
    "slug": "longest-repeating-char-replacement",
    "difficulty": "medium",
    "category": "11. Sliding Window",
    "companies": [
      "Google",
      "Razorpay"
    ]
  },
  {
    "id": 218,
    "title": "Minimum window substring",
    "slug": "minimum-window-substring",
    "difficulty": "medium",
    "category": "11. Sliding Window",
    "companies": [
      "Flipkart",
      "Razorpay",
      "Infosys",
      "PhonePe"
    ]
  },
  {
    "id": 219,
    "title": "Minimum window subsequence",
    "slug": "minimum-window-subsequence",
    "difficulty": "medium",
    "category": "11. Sliding Window",
    "companies": [
      "PhonePe",
      "Swiggy",
      "Infosys",
      "Salesforce"
    ]
  },
  {
    "id": 220,
    "title": "Subarray with k diff integers",
    "slug": "subarray-with-k-diff-integers",
    "difficulty": "medium",
    "category": "11. Sliding Window",
    "companies": [
      "PhonePe",
      "Swiggy",
      "Salesforce",
      "Amazon"
    ]
  },
  {
    "id": 221,
    "title": "Sliding window median",
    "slug": "sliding-window-median",
    "difficulty": "medium",
    "category": "11. Sliding Window",
    "companies": [
      "Adobe",
      "PhonePe",
      "Zomato",
      "Google"
    ]
  },
  {
    "id": 222,
    "title": "BFS Traversal",
    "slug": "bfs-traversal",
    "difficulty": "hard",
    "category": "12. Graph",
    "companies": [
      "Microsoft",
      "Adobe",
      "PhonePe"
    ]
  },
  {
    "id": 223,
    "title": "DFS Traversal",
    "slug": "dfs-traversal",
    "difficulty": "hard",
    "category": "12. Graph",
    "companies": [
      "PhonePe",
      "Google",
      "Razorpay"
    ]
  },
  {
    "id": 224,
    "title": "Detect cycle in Directed graph",
    "slug": "detect-cycle-in-directed-graph",
    "difficulty": "hard",
    "category": "12. Graph",
    "companies": [
      "TCS",
      "Flipkart",
      "Amazon",
      "Razorpay"
    ]
  },
  {
    "id": 225,
    "title": "Detect cycle in Undirected graph",
    "slug": "detect-cycle-in-undirected-graph",
    "difficulty": "hard",
    "category": "12. Graph",
    "companies": [
      "Zomato",
      "Salesforce"
    ]
  },
  {
    "id": 226,
    "title": "Detect Negative cycle in graph",
    "slug": "detect-negative-cycle-in-graph",
    "difficulty": "hard",
    "category": "12. Graph",
    "companies": [
      "Zomato",
      "Amazon"
    ]
  },
  {
    "id": 227,
    "title": "Connected component",
    "slug": "connected-component",
    "difficulty": "hard",
    "category": "12. Graph",
    "companies": [
      "PhonePe",
      "Adobe",
      "Swiggy"
    ]
  },
  {
    "id": 228,
    "title": "Number of Provinces",
    "slug": "number-of-provinces",
    "difficulty": "hard",
    "category": "12. Graph",
    "companies": [
      "Google",
      "Amazon",
      "Microsoft"
    ]
  },
  {
    "id": 229,
    "title": "Number of Islands",
    "slug": "number-of-islands",
    "difficulty": "hard",
    "category": "12. Graph",
    "companies": [
      "Adobe",
      "Google",
      "Amazon"
    ]
  },
  {
    "id": 230,
    "title": "Number of distinct island",
    "slug": "number-of-distinct-island",
    "difficulty": "hard",
    "category": "12. Graph",
    "companies": [
      "Flipkart",
      "TCS",
      "Razorpay",
      "Microsoft"
    ]
  },
  {
    "id": 231,
    "title": "Number of closed island",
    "slug": "number-of-closed-island",
    "difficulty": "hard",
    "category": "12. Graph",
    "companies": [
      "TCS",
      "Zomato",
      "Google"
    ]
  },
  {
    "id": 232,
    "title": "Bipartite graph",
    "slug": "bipartite-graph",
    "difficulty": "hard",
    "category": "12. Graph",
    "companies": [
      "Infosys",
      "Salesforce",
      "Razorpay",
      "TCS"
    ]
  },
  {
    "id": 233,
    "title": "M-colouring",
    "slug": "m-colouring",
    "difficulty": "hard",
    "category": "12. Graph",
    "companies": [
      "PhonePe",
      "Flipkart"
    ]
  },
  {
    "id": 234,
    "title": "Permutations of a string",
    "slug": "permutations-of-a-string",
    "difficulty": "medium",
    "category": "13. Backtracking & Recursion Advanced",
    "companies": [
      "TCS",
      "Flipkart",
      "Adobe"
    ]
  },
  {
    "id": 235,
    "title": "Permutation II",
    "slug": "permutation-ii",
    "difficulty": "medium",
    "category": "13. Backtracking & Recursion Advanced",
    "companies": [
      "Flipkart",
      "Microsoft",
      "TCS"
    ]
  },
  {
    "id": 236,
    "title": "Combination sum I",
    "slug": "combination-sum-i",
    "difficulty": "medium",
    "category": "13. Backtracking & Recursion Advanced",
    "companies": [
      "PhonePe",
      "Flipkart",
      "Adobe",
      "TCS"
    ]
  },
  {
    "id": 237,
    "title": "Combination sum II",
    "slug": "combination-sum-ii",
    "difficulty": "medium",
    "category": "13. Backtracking & Recursion Advanced",
    "companies": [
      "Flipkart",
      "Microsoft",
      "Adobe",
      "Amazon"
    ]
  },
  {
    "id": 238,
    "title": "Combination sum III",
    "slug": "combination-sum-iii",
    "difficulty": "medium",
    "category": "13. Backtracking & Recursion Advanced",
    "companies": [
      "Adobe",
      "Google",
      "PhonePe"
    ]
  },
  {
    "id": 239,
    "title": "Rat in maze",
    "slug": "rat-in-maze",
    "difficulty": "medium",
    "category": "13. Backtracking & Recursion Advanced",
    "companies": [
      "Salesforce",
      "Adobe",
      "Flipkart"
    ]
  },
  {
    "id": 240,
    "title": "Possible words from phone digits",
    "slug": "possible-words-from-phone-digits",
    "difficulty": "medium",
    "category": "13. Backtracking & Recursion Advanced",
    "companies": [
      "Razorpay",
      "Flipkart",
      "Microsoft",
      "Infosys"
    ]
  },
  {
    "id": 241,
    "title": "Subsets",
    "slug": "subsets",
    "difficulty": "medium",
    "category": "13. Backtracking & Recursion Advanced",
    "companies": [
      "Salesforce",
      "PhonePe",
      "Swiggy"
    ]
  },
  {
    "id": 242,
    "title": "Unique subset",
    "slug": "unique-subset",
    "difficulty": "medium",
    "category": "13. Backtracking & Recursion Advanced",
    "companies": [
      "Infosys",
      "Salesforce",
      "Adobe",
      "Flipkart"
    ]
  },
  {
    "id": 243,
    "title": "N-Queen",
    "slug": "n-queen",
    "difficulty": "medium",
    "category": "13. Backtracking & Recursion Advanced",
    "companies": [
      "Google",
      "Swiggy",
      "TCS",
      "Infosys"
    ]
  },
  {
    "id": 244,
    "title": "N Queen II",
    "slug": "n-queen-ii",
    "difficulty": "medium",
    "category": "13. Backtracking & Recursion Advanced",
    "companies": [
      "Zomato",
      "TCS",
      "Amazon",
      "Infosys"
    ]
  },
  {
    "id": 245,
    "title": "Permutation with spaces",
    "slug": "permutation-with-spaces",
    "difficulty": "medium",
    "category": "13. Backtracking & Recursion Advanced",
    "companies": [
      "Salesforce",
      "Microsoft",
      "Flipkart"
    ]
  },
  {
    "id": 246,
    "title": "Generate parentheses",
    "slug": "generate-parentheses",
    "difficulty": "medium",
    "category": "13. Backtracking & Recursion Advanced",
    "companies": [
      "Swiggy",
      "Infosys",
      "Flipkart",
      "Microsoft"
    ]
  },
  {
    "id": 247,
    "title": "Generate IP address",
    "slug": "generate-ip-address",
    "difficulty": "medium",
    "category": "13. Backtracking & Recursion Advanced",
    "companies": [
      "Microsoft",
      "Amazon"
    ]
  },
  {
    "id": 248,
    "title": "Solve the sudoku",
    "slug": "solve-the-sudoku",
    "difficulty": "medium",
    "category": "13. Backtracking & Recursion Advanced",
    "companies": [
      "Swiggy",
      "Razorpay",
      "Google"
    ]
  },
  {
    "id": 249,
    "title": "kth permutation",
    "slug": "kth-permutation",
    "difficulty": "medium",
    "category": "13. Backtracking & Recursion Advanced",
    "companies": [
      "Google",
      "Swiggy"
    ]
  },
  {
    "id": 250,
    "title": "Word search",
    "slug": "word-search",
    "difficulty": "medium",
    "category": "13. Backtracking & Recursion Advanced",
    "companies": [
      "Google",
      "Amazon",
      "Salesforce",
      "TCS"
    ]
  },
  {
    "id": 251,
    "title": "Palindrome partition of string",
    "slug": "palindrome-partition-of-string",
    "difficulty": "medium",
    "category": "13. Backtracking & Recursion Advanced",
    "companies": [
      "TCS",
      "Swiggy",
      "Infosys"
    ]
  },
  {
    "id": 252,
    "title": "Decode the string",
    "slug": "decode-the-string",
    "difficulty": "medium",
    "category": "13. Backtracking & Recursion Advanced",
    "companies": [
      "Adobe",
      "Salesforce"
    ]
  },
  {
    "id": 253,
    "title": "Letter case permutation",
    "slug": "letter-case-permutation",
    "difficulty": "medium",
    "category": "13. Backtracking & Recursion Advanced",
    "companies": [
      "Microsoft",
      "Adobe",
      "Amazon"
    ]
  },
  {
    "id": 254,
    "title": "Sum string",
    "slug": "sum-string",
    "difficulty": "medium",
    "category": "13. Backtracking & Recursion Advanced",
    "companies": [
      "Infosys",
      "TCS",
      "PhonePe"
    ]
  },
  {
    "id": 255,
    "title": "Word boggle",
    "slug": "word-boggle",
    "difficulty": "medium",
    "category": "13. Backtracking & Recursion Advanced",
    "companies": [
      "Google",
      "Infosys",
      "Amazon"
    ]
  },
  {
    "id": 256,
    "title": "Largest number in k swaps",
    "slug": "largest-number-in-k-swaps",
    "difficulty": "medium",
    "category": "13. Backtracking & Recursion Advanced",
    "companies": [
      "Adobe",
      "PhonePe",
      "Salesforce",
      "Google"
    ]
  },
  {
    "id": 257,
    "title": "Partition array to k subsets",
    "slug": "partition-array-to-k-subsets",
    "difficulty": "medium",
    "category": "13. Backtracking & Recursion Advanced",
    "companies": [
      "Zomato",
      "TCS",
      "Infosys"
    ]
  },
  {
    "id": 258,
    "title": "Minimum number of jumps",
    "slug": "minimum-number-of-jumps",
    "difficulty": "medium",
    "category": "14. Greedy",
    "companies": [
      "Google",
      "TCS"
    ]
  },
  {
    "id": 259,
    "title": "Minimum operations",
    "slug": "minimum-operations",
    "difficulty": "medium",
    "category": "14. Greedy",
    "companies": [
      "Swiggy",
      "Microsoft",
      "Adobe"
    ]
  },
  {
    "id": 260,
    "title": "Minimize the sum of product",
    "slug": "minimize-the-sum-of-product",
    "difficulty": "medium",
    "category": "14. Greedy",
    "companies": [
      "Adobe",
      "Google",
      "Amazon",
      "Microsoft"
    ]
  },
  {
    "id": 261,
    "title": "Largest number possible",
    "slug": "largest-number-possible",
    "difficulty": "medium",
    "category": "14. Greedy",
    "companies": [
      "Adobe",
      "Zomato"
    ]
  },
  {
    "id": 262,
    "title": "Lemonade change",
    "slug": "lemonade-change",
    "difficulty": "medium",
    "category": "14. Greedy",
    "companies": [
      "Infosys",
      "Google",
      "Flipkart",
      "PhonePe"
    ]
  },
  {
    "id": 263,
    "title": "Activity selection prob",
    "slug": "activity-selection-prob",
    "difficulty": "medium",
    "category": "14. Greedy",
    "companies": [
      "Zomato",
      "Microsoft",
      "Adobe",
      "Infosys"
    ]
  },
  {
    "id": 264,
    "title": "N meetings in a room",
    "slug": "n-meetings-in-a-room",
    "difficulty": "medium",
    "category": "14. Greedy",
    "companies": [
      "Swiggy",
      "TCS"
    ]
  },
  {
    "id": 265,
    "title": "Minimum platforms",
    "slug": "minimum-platforms",
    "difficulty": "medium",
    "category": "14. Greedy",
    "companies": [
      "Flipkart",
      "Zomato",
      "PhonePe"
    ]
  },
  {
    "id": 266,
    "title": "Minimize the height",
    "slug": "minimize-the-height",
    "difficulty": "medium",
    "category": "14. Greedy",
    "companies": [
      "Zomato",
      "Infosys",
      "Salesforce",
      "Swiggy"
    ]
  },
  {
    "id": 267,
    "title": "Minimum number of coins using greedy",
    "slug": "minimum-number-of-coins-using-greedy",
    "difficulty": "medium",
    "category": "14. Greedy",
    "companies": [
      "Google",
      "Amazon",
      "Adobe",
      "PhonePe"
    ]
  },
  {
    "id": 268,
    "title": "Job sequencing prob",
    "slug": "job-sequencing-prob",
    "difficulty": "medium",
    "category": "14. Greedy",
    "companies": [
      "Infosys",
      "Google",
      "TCS"
    ]
  },
  {
    "id": 269,
    "title": "Fractional knapsack",
    "slug": "fractional-knapsack",
    "difficulty": "medium",
    "category": "14. Greedy",
    "companies": [
      "Swiggy",
      "Razorpay"
    ]
  },
  {
    "id": 270,
    "title": "Jump game",
    "slug": "jump-game",
    "difficulty": "medium",
    "category": "14. Greedy",
    "companies": [
      "PhonePe",
      "Microsoft",
      "Razorpay"
    ]
  },
  {
    "id": 271,
    "title": "Insert interval",
    "slug": "insert-interval",
    "difficulty": "medium",
    "category": "14. Greedy",
    "companies": [
      "Swiggy",
      "Google",
      "Infosys"
    ]
  },
  {
    "id": 272,
    "title": "Merge interval",
    "slug": "merge-interval",
    "difficulty": "medium",
    "category": "14. Greedy",
    "companies": [
      "Flipkart",
      "Microsoft"
    ]
  },
  {
    "id": 273,
    "title": "Non overlapping interval",
    "slug": "non-overlapping-interval",
    "difficulty": "medium",
    "category": "14. Greedy",
    "companies": [
      "Zomato",
      "TCS",
      "PhonePe",
      "Flipkart"
    ]
  },
  {
    "id": 274,
    "title": "Minimum cost of ropes",
    "slug": "minimum-cost-of-ropes",
    "difficulty": "medium",
    "category": "14. Greedy",
    "companies": [
      "Infosys",
      "PhonePe",
      "Zomato",
      "Adobe"
    ]
  },
  {
    "id": 275,
    "title": "Partition labels",
    "slug": "partition-labels",
    "difficulty": "medium",
    "category": "14. Greedy",
    "companies": [
      "Salesforce",
      "Zomato",
      "TCS",
      "Flipkart"
    ]
  },
  {
    "id": 276,
    "title": "Cinema seat allocation",
    "slug": "cinema-seat-allocation",
    "difficulty": "medium",
    "category": "14. Greedy",
    "companies": [
      "Microsoft",
      "Razorpay",
      "Flipkart",
      "PhonePe"
    ]
  },
  {
    "id": 277,
    "title": "Max length chain",
    "slug": "max-length-chain",
    "difficulty": "medium",
    "category": "14. Greedy",
    "companies": [
      "Flipkart",
      "TCS"
    ]
  },
  {
    "id": 278,
    "title": "Valid parentheses - Minimum",
    "slug": "valid-parentheses-minimum",
    "difficulty": "medium",
    "category": "14. Greedy",
    "companies": [
      "Infosys",
      "Razorpay",
      "Adobe",
      "Flipkart"
    ]
  },
  {
    "id": 279,
    "title": "Shortest job first",
    "slug": "shortest-job-first",
    "difficulty": "medium",
    "category": "14. Greedy",
    "companies": [
      "Razorpay",
      "Microsoft"
    ]
  },
  {
    "id": 280,
    "title": "Least recently used",
    "slug": "least-recently-used",
    "difficulty": "medium",
    "category": "14. Greedy",
    "companies": [
      "Salesforce",
      "Razorpay",
      "PhonePe"
    ]
  },
  {
    "id": 281,
    "title": "Count num of hops",
    "slug": "count-num-of-hops",
    "difficulty": "hard",
    "category": "15. Dynamic Programming",
    "companies": [
      "Flipkart",
      "Microsoft"
    ]
  },
  {
    "id": 282,
    "title": "Count way to reach nth stair",
    "slug": "count-way-to-reach-nth-stair",
    "difficulty": "hard",
    "category": "15. Dynamic Programming",
    "companies": [
      "Flipkart",
      "Zomato",
      "Adobe",
      "TCS"
    ]
  },
  {
    "id": 283,
    "title": "House robber",
    "slug": "house-robber",
    "difficulty": "hard",
    "category": "15. Dynamic Programming",
    "companies": [
      "TCS",
      "Microsoft",
      "Adobe"
    ]
  },
  {
    "id": 284,
    "title": "House robber II",
    "slug": "house-robber-ii",
    "difficulty": "hard",
    "category": "15. Dynamic Programming",
    "companies": [
      "Infosys",
      "Salesforce",
      "Amazon",
      "Adobe"
    ]
  },
  {
    "id": 285,
    "title": "Count paths - grid",
    "slug": "count-paths-grid",
    "difficulty": "hard",
    "category": "15. Dynamic Programming",
    "companies": [
      "Amazon",
      "Adobe",
      "PhonePe",
      "Infosys"
    ]
  },
  {
    "id": 286,
    "title": "Unique paths II",
    "slug": "unique-paths-ii",
    "difficulty": "hard",
    "category": "15. Dynamic Programming",
    "companies": [
      "Razorpay",
      "Flipkart",
      "PhonePe"
    ]
  },
  {
    "id": 287,
    "title": "Count all possible paths with condition",
    "slug": "count-all-possible-paths-with-condition",
    "difficulty": "hard",
    "category": "15. Dynamic Programming",
    "companies": [
      "Infosys",
      "Google",
      "PhonePe"
    ]
  },
  {
    "id": 288,
    "title": "Minimum path sum in grid",
    "slug": "minimum-path-sum-in-grid",
    "difficulty": "hard",
    "category": "15. Dynamic Programming",
    "companies": [
      "Google",
      "Flipkart",
      "Razorpay",
      "Salesforce"
    ]
  },
  {
    "id": 289,
    "title": "Max path sum",
    "slug": "max-path-sum",
    "difficulty": "hard",
    "category": "15. Dynamic Programming",
    "companies": [
      "PhonePe",
      "Infosys",
      "Salesforce",
      "Google"
    ]
  },
  {
    "id": 290,
    "title": "Minimum path sum in triangular grid",
    "slug": "minimum-path-sum-in-triangular-grid",
    "difficulty": "hard",
    "category": "15. Dynamic Programming",
    "companies": [
      "PhonePe",
      "Infosys",
      "Salesforce"
    ]
  },
  {
    "id": 291,
    "title": "Number of paths with k coins",
    "slug": "number-of-paths-with-k-coins",
    "difficulty": "hard",
    "category": "15. Dynamic Programming",
    "companies": [
      "Zomato",
      "Adobe"
    ]
  },
  {
    "id": 292,
    "title": "Minimum/Maximum falling path sum",
    "slug": "minimum-maximum-falling-path-sum",
    "difficulty": "hard",
    "category": "15. Dynamic Programming",
    "companies": [
      "Zomato",
      "Amazon",
      "Google"
    ]
  },
  {
    "id": 293,
    "title": "Minimum falling path sum II",
    "slug": "minimum-falling-path-sum-ii",
    "difficulty": "hard",
    "category": "15. Dynamic Programming",
    "companies": [
      "Google",
      "Amazon",
      "Infosys",
      "Zomato"
    ]
  },
  {
    "id": 294,
    "title": "Subset sum problem",
    "slug": "subset-sum-problem",
    "difficulty": "hard",
    "category": "15. Dynamic Programming",
    "companies": [
      "PhonePe",
      "Razorpay",
      "Amazon",
      "Salesforce"
    ]
  },
  {
    "id": 295,
    "title": "Count subset with given sum k",
    "slug": "count-subset-with-given-sum-k",
    "difficulty": "hard",
    "category": "15. Dynamic Programming",
    "companies": [
      "Zomato",
      "Google"
    ]
  },
  {
    "id": 296,
    "title": "Partition equal subset sum",
    "slug": "partition-equal-subset-sum",
    "difficulty": "hard",
    "category": "15. Dynamic Programming",
    "companies": [
      "PhonePe",
      "Zomato",
      "Salesforce",
      "Google"
    ]
  },
  {
    "id": 297,
    "title": "Minimum sum partition",
    "slug": "minimum-sum-partition",
    "difficulty": "hard",
    "category": "15. Dynamic Programming",
    "companies": [
      "Razorpay",
      "Salesforce",
      "Flipkart"
    ]
  },
  {
    "id": 298,
    "title": "Count partition with given diff",
    "slug": "count-partition-with-given-diff",
    "difficulty": "hard",
    "category": "15. Dynamic Programming",
    "companies": [
      "Microsoft",
      "Zomato"
    ]
  },
  {
    "id": 299,
    "title": "0-1 Knapsack",
    "slug": "0-1-knapsack",
    "difficulty": "hard",
    "category": "15. Dynamic Programming",
    "companies": [
      "Microsoft",
      "Razorpay",
      "Adobe"
    ]
  },
  {
    "id": 300,
    "title": "Maximum non adjacent subsequence",
    "slug": "maximum-non-adjacent-subsequence",
    "difficulty": "hard",
    "category": "15. Dynamic Programming",
    "companies": [
      "Salesforce",
      "Flipkart"
    ]
  },
  {
    "id": 301,
    "title": "Coin change",
    "slug": "coin-change",
    "difficulty": "hard",
    "category": "15. Dynamic Programming",
    "companies": [
      "Flipkart",
      "TCS",
      "Salesforce"
    ]
  },
  {
    "id": 302,
    "title": "Min number of coins",
    "slug": "min-number-of-coins",
    "difficulty": "hard",
    "category": "15. Dynamic Programming",
    "companies": [
      "TCS",
      "Flipkart",
      "Zomato",
      "Google"
    ]
  },
  {
    "id": 303,
    "title": "Rod cutting",
    "slug": "rod-cutting",
    "difficulty": "hard",
    "category": "15. Dynamic Programming",
    "companies": [
      "Salesforce",
      "Swiggy",
      "Zomato",
      "TCS"
    ]
  },
  {
    "id": 304,
    "title": "Target sum",
    "slug": "target-sum",
    "difficulty": "hard",
    "category": "15. Dynamic Programming",
    "companies": [
      "Zomato",
      "PhonePe"
    ]
  },
  {
    "id": 305,
    "title": "Minimum cost to fill given weight in bag",
    "slug": "minimum-cost-to-fill-given-weight-in-bag",
    "difficulty": "hard",
    "category": "15. Dynamic Programming",
    "companies": [
      "Google",
      "Swiggy",
      "Flipkart"
    ]
  },
  {
    "id": 306,
    "title": "Knapsack with duplication items",
    "slug": "knapsack-with-duplication-items",
    "difficulty": "hard",
    "category": "15. Dynamic Programming",
    "companies": [
      "Salesforce",
      "Microsoft",
      "Zomato"
    ]
  },
  {
    "id": 307,
    "title": "Longest increasing subsequence",
    "slug": "longest-increasing-subsequence",
    "difficulty": "hard",
    "category": "15. Dynamic Programming",
    "companies": [
      "Razorpay",
      "Swiggy",
      "Amazon",
      "Infosys"
    ]
  },
  {
    "id": 308,
    "title": "Print longest increasing subsequence",
    "slug": "print-longest-increasing-subsequence",
    "difficulty": "hard",
    "category": "15. Dynamic Programming",
    "companies": [
      "Salesforce",
      "TCS"
    ]
  },
  {
    "id": 309,
    "title": "Longest bitonic subsequence",
    "slug": "longest-bitonic-subsequence",
    "difficulty": "hard",
    "category": "15. Dynamic Programming",
    "companies": [
      "Microsoft",
      "Swiggy",
      "Salesforce"
    ]
  },
  {
    "id": 310,
    "title": "Longest divisible subset",
    "slug": "longest-divisible-subset",
    "difficulty": "hard",
    "category": "15. Dynamic Programming",
    "companies": [
      "Google",
      "Flipkart"
    ]
  },
  {
    "id": 311,
    "title": "Longest string chain",
    "slug": "longest-string-chain",
    "difficulty": "hard",
    "category": "15. Dynamic Programming",
    "companies": [
      "Microsoft",
      "Swiggy"
    ]
  },
  {
    "id": 312,
    "title": "Num of longest increasing subsequence",
    "slug": "num-of-longest-increasing-subsequence",
    "difficulty": "hard",
    "category": "15. Dynamic Programming",
    "companies": [
      "Flipkart",
      "TCS",
      "Adobe",
      "Google"
    ]
  },
  {
    "id": 313,
    "title": "Longest common subsequence",
    "slug": "longest-common-subsequence",
    "difficulty": "hard",
    "category": "15. Dynamic Programming",
    "companies": [
      "Google",
      "Amazon",
      "Microsoft"
    ]
  },
  {
    "id": 314,
    "title": "Print Longest common subsequence",
    "slug": "print-longest-common-subsequence",
    "difficulty": "hard",
    "category": "15. Dynamic Programming",
    "companies": [
      "Google",
      "Zomato",
      "Swiggy",
      "Amazon"
    ]
  },
  {
    "id": 315,
    "title": "Longest palindromic subsequence",
    "slug": "longest-palindromic-subsequence",
    "difficulty": "hard",
    "category": "15. Dynamic Programming",
    "companies": [
      "Adobe",
      "Infosys",
      "TCS"
    ]
  },
  {
    "id": 316,
    "title": "Form a palindrome with minimum insertions",
    "slug": "form-a-palindrome-with-minimum-insertions",
    "difficulty": "hard",
    "category": "15. Dynamic Programming",
    "companies": [
      "Microsoft",
      "Razorpay",
      "Infosys"
    ]
  },
  {
    "id": 317,
    "title": "Min num of deletions and insertions to make string s1 equal to s2",
    "slug": "min-num-of-deletions-and-insertions-to-make-string-s1-equal-to-s2",
    "difficulty": "hard",
    "category": "15. Dynamic Programming",
    "companies": [
      "Razorpay",
      "Flipkart",
      "Adobe",
      "Amazon"
    ]
  },
  {
    "id": 318,
    "title": "Shortest common supersequence",
    "slug": "shortest-common-supersequence",
    "difficulty": "hard",
    "category": "15. Dynamic Programming",
    "companies": [
      "Microsoft",
      "Infosys",
      "Salesforce",
      "Amazon"
    ]
  },
  {
    "id": 319,
    "title": "Longest common substring/subarray",
    "slug": "longest-common-substring-subarray",
    "difficulty": "hard",
    "category": "15. Dynamic Programming",
    "companies": [
      "Razorpay",
      "Microsoft"
    ]
  },
  {
    "id": 320,
    "title": "Longest palindromic substring",
    "slug": "longest-palindromic-substring",
    "difficulty": "hard",
    "category": "15. Dynamic Programming",
    "companies": [
      "Google",
      "PhonePe"
    ]
  },
  {
    "id": 321,
    "title": "Longest repeating subsequence",
    "slug": "longest-repeating-subsequence",
    "difficulty": "hard",
    "category": "15. Dynamic Programming",
    "companies": [
      "Flipkart",
      "Adobe",
      "Salesforce",
      "Microsoft"
    ]
  },
  {
    "id": 322,
    "title": "Edit distance",
    "slug": "edit-distance",
    "difficulty": "hard",
    "category": "15. Dynamic Programming",
    "companies": [
      "TCS",
      "Google",
      "Salesforce",
      "PhonePe"
    ]
  },
  {
    "id": 323,
    "title": "Distinct occurrence",
    "slug": "distinct-occurrence",
    "difficulty": "hard",
    "category": "15. Dynamic Programming",
    "companies": [
      "Google",
      "Swiggy"
    ]
  },
  {
    "id": 324,
    "title": "Wildcard pattern matching",
    "slug": "wildcard-pattern-matching",
    "difficulty": "hard",
    "category": "15. Dynamic Programming",
    "companies": [
      "Salesforce",
      "Flipkart",
      "TCS"
    ]
  },
  {
    "id": 325,
    "title": "Longest valid parentheses",
    "slug": "longest-valid-parentheses",
    "difficulty": "hard",
    "category": "15. Dynamic Programming",
    "companies": [
      "Google",
      "Amazon"
    ]
  },
  {
    "id": 326,
    "title": "Word break",
    "slug": "word-break",
    "difficulty": "hard",
    "category": "15. Dynamic Programming",
    "companies": [
      "Salesforce",
      "Infosys",
      "Google",
      "Amazon"
    ]
  },
  {
    "id": 327,
    "title": "Word break II",
    "slug": "word-break-ii",
    "difficulty": "hard",
    "category": "15. Dynamic Programming",
    "companies": [
      "PhonePe",
      "Amazon",
      "Google"
    ]
  },
  {
    "id": 328,
    "title": "Word wrap",
    "slug": "word-wrap",
    "difficulty": "hard",
    "category": "15. Dynamic Programming",
    "companies": [
      "Flipkart",
      "Adobe"
    ]
  },
  {
    "id": 329,
    "title": "Interleaved strings",
    "slug": "interleaved-strings",
    "difficulty": "hard",
    "category": "15. Dynamic Programming",
    "companies": [
      "Flipkart",
      "Zomato",
      "TCS"
    ]
  },
  {
    "id": 330,
    "title": "Best time to buy and sell stock",
    "slug": "best-time-to-buy-and-sell-stock",
    "difficulty": "hard",
    "category": "15. Dynamic Programming",
    "companies": [
      "Google",
      "Zomato",
      "Salesforce",
      "Adobe"
    ]
  },
  {
    "id": 331,
    "title": "Best time to buy and sell stock II",
    "slug": "best-time-to-buy-and-sell-stock-ii",
    "difficulty": "hard",
    "category": "15. Dynamic Programming",
    "companies": [
      "Zomato",
      "Razorpay",
      "PhonePe",
      "Amazon"
    ]
  },
  {
    "id": 332,
    "title": "Best time to buy and sell stock III",
    "slug": "best-time-to-buy-and-sell-stock-iii",
    "difficulty": "hard",
    "category": "15. Dynamic Programming",
    "companies": [
      "Google",
      "Amazon",
      "Microsoft",
      "TCS"
    ]
  },
  {
    "id": 333,
    "title": "Best time to buy and sell stock IV",
    "slug": "best-time-to-buy-and-sell-stock-iv",
    "difficulty": "hard",
    "category": "15. Dynamic Programming",
    "companies": [
      "Amazon",
      "Salesforce",
      "PhonePe"
    ]
  },
  {
    "id": 334,
    "title": "Best time to buy and sell stock with cooldown",
    "slug": "best-time-to-buy-and-sell-stock-with-cooldown",
    "difficulty": "hard",
    "category": "15. Dynamic Programming",
    "companies": [
      "Microsoft",
      "PhonePe"
    ]
  },
  {
    "id": 335,
    "title": "Best time to buy and sell stock with transaction fee",
    "slug": "best-time-to-buy-and-sell-stock-with-transaction-fee",
    "difficulty": "hard",
    "category": "15. Dynamic Programming",
    "companies": [
      "Microsoft",
      "Amazon",
      "Salesforce"
    ]
  },
  {
    "id": 336,
    "title": "Matrix chain multiplication",
    "slug": "matrix-chain-multiplication",
    "difficulty": "hard",
    "category": "15. Dynamic Programming",
    "companies": [
      "Salesforce",
      "Swiggy",
      "PhonePe"
    ]
  },
  {
    "id": 337,
    "title": "Minimum cost to cut stick",
    "slug": "minimum-cost-to-cut-stick",
    "difficulty": "hard",
    "category": "15. Dynamic Programming",
    "companies": [
      "Google",
      "Amazon"
    ]
  },
  {
    "id": 338,
    "title": "Burst balloons",
    "slug": "burst-balloons",
    "difficulty": "hard",
    "category": "15. Dynamic Programming",
    "companies": [
      "Flipkart",
      "Adobe"
    ]
  },
  {
    "id": 339,
    "title": "Boolean Parenthesization",
    "slug": "boolean-parenthesization",
    "difficulty": "hard",
    "category": "15. Dynamic Programming",
    "companies": [
      "PhonePe",
      "Amazon"
    ]
  },
  {
    "id": 340,
    "title": "Palindrome partitioning",
    "slug": "palindrome-partitioning",
    "difficulty": "hard",
    "category": "15. Dynamic Programming",
    "companies": [
      "PhonePe",
      "Adobe",
      "Zomato"
    ]
  },
  {
    "id": 341,
    "title": "Partition array for max sum",
    "slug": "partition-array-for-max-sum",
    "difficulty": "hard",
    "category": "15. Dynamic Programming",
    "companies": [
      "Razorpay",
      "PhonePe",
      "Adobe",
      "Infosys"
    ]
  },
  {
    "id": 342,
    "title": "Max rectangles area with all 1s",
    "slug": "max-rectangles-area-with-all-1s",
    "difficulty": "hard",
    "category": "15. Dynamic Programming",
    "companies": [
      "Google",
      "Amazon",
      "Microsoft",
      "Infosys"
    ]
  },
  {
    "id": 343,
    "title": "Count square submatrices",
    "slug": "count-square-submatrices",
    "difficulty": "hard",
    "category": "15. Dynamic Programming",
    "companies": [
      "Google",
      "Flipkart"
    ]
  },
  {
    "id": 344,
    "title": "Min heap implementation",
    "slug": "min-heap-implementation",
    "difficulty": "easy",
    "category": "16. Heaps",
    "companies": [
      "Google",
      "Flipkart",
      "Razorpay"
    ]
  },
  {
    "id": 345,
    "title": "Max heap implementation",
    "slug": "max-heap-implementation",
    "difficulty": "easy",
    "category": "16. Heaps",
    "companies": [
      "Infosys",
      "Salesforce",
      "PhonePe"
    ]
  },
  {
    "id": 346,
    "title": "Convert min heap to max heap",
    "slug": "convert-min-heap-to-max-heap",
    "difficulty": "easy",
    "category": "16. Heaps",
    "companies": [
      "Zomato",
      "Microsoft",
      "Salesforce",
      "Swiggy"
    ]
  },
  {
    "id": 347,
    "title": "kth largest in array",
    "slug": "kth-largest-in-array",
    "difficulty": "easy",
    "category": "16. Heaps",
    "companies": [
      "Razorpay",
      "Swiggy",
      "Salesforce",
      "PhonePe"
    ]
  },
  {
    "id": 348,
    "title": "kth smallest in array",
    "slug": "kth-smallest-in-array",
    "difficulty": "easy",
    "category": "16. Heaps",
    "companies": [
      "TCS",
      "Flipkart"
    ]
  },
  {
    "id": 349,
    "title": "Top k frequent elements",
    "slug": "top-k-frequent-elements",
    "difficulty": "easy",
    "category": "16. Heaps",
    "companies": [
      "PhonePe",
      "Swiggy",
      "Razorpay",
      "Flipkart"
    ]
  },
  {
    "id": 350,
    "title": "Top k frequent words",
    "slug": "top-k-frequent-words",
    "difficulty": "easy",
    "category": "16. Heaps",
    "companies": [
      "Razorpay",
      "Zomato"
    ]
  },
  {
    "id": 351,
    "title": "Frequency sort",
    "slug": "frequency-sort",
    "difficulty": "easy",
    "category": "16. Heaps",
    "companies": [
      "Swiggy",
      "Microsoft",
      "PhonePe"
    ]
  },
  {
    "id": 352,
    "title": "kth largest num in streams",
    "slug": "kth-largest-num-in-streams",
    "difficulty": "easy",
    "category": "16. Heaps",
    "companies": [
      "Infosys",
      "Microsoft",
      "Salesforce",
      "Amazon"
    ]
  },
  {
    "id": 353,
    "title": "Reorganize string",
    "slug": "reorganize-string",
    "difficulty": "easy",
    "category": "16. Heaps",
    "companies": [
      "Amazon",
      "Swiggy"
    ]
  },
  {
    "id": 354,
    "title": "Reorganize string k distance apart",
    "slug": "reorganize-string-k-distance-apart",
    "difficulty": "easy",
    "category": "16. Heaps",
    "companies": [
      "Microsoft",
      "PhonePe"
    ]
  },
  {
    "id": 355,
    "title": "kth smallest sum of matrix",
    "slug": "kth-smallest-sum-of-matrix",
    "difficulty": "easy",
    "category": "16. Heaps",
    "companies": [
      "Google",
      "TCS"
    ]
  },
  {
    "id": 356,
    "title": "Ugly num II",
    "slug": "ugly-num-ii",
    "difficulty": "easy",
    "category": "16. Heaps",
    "companies": [
      "Microsoft",
      "Swiggy",
      "TCS"
    ]
  },
  {
    "id": 357,
    "title": "Merge k sorted array",
    "slug": "merge-k-sorted-array",
    "difficulty": "easy",
    "category": "16. Heaps",
    "companies": [
      "Microsoft",
      "Amazon",
      "TCS"
    ]
  },
  {
    "id": 358,
    "title": "k pairs with smallest sum",
    "slug": "k-pairs-with-smallest-sum",
    "difficulty": "easy",
    "category": "16. Heaps",
    "companies": [
      "Microsoft",
      "PhonePe",
      "Razorpay"
    ]
  },
  {
    "id": 359,
    "title": "k smallest nums in M sorted list",
    "slug": "k-smallest-nums-in-m-sorted-list",
    "difficulty": "easy",
    "category": "16. Heaps",
    "companies": [
      "Google",
      "Amazon"
    ]
  },
  {
    "id": 360,
    "title": "Find median from data stream",
    "slug": "find-median-from-data-stream",
    "difficulty": "easy",
    "category": "16. Heaps",
    "companies": [
      "Google",
      "Infosys",
      "Adobe",
      "Amazon"
    ]
  },
  {
    "id": 361,
    "title": "Sliding window median",
    "slug": "sliding-window-median",
    "difficulty": "easy",
    "category": "16. Heaps",
    "companies": [
      "Microsoft",
      "PhonePe",
      "Amazon",
      "Zomato"
    ]
  },
  {
    "id": 362,
    "title": "Maximum capital/IPO",
    "slug": "maximum-capital-ipo",
    "difficulty": "easy",
    "category": "16. Heaps",
    "companies": [
      "Microsoft",
      "Zomato"
    ]
  },
  {
    "id": 363,
    "title": "Minimum cost to connect ropes",
    "slug": "minimum-cost-to-connect-ropes",
    "difficulty": "easy",
    "category": "16. Heaps",
    "companies": [
      "TCS",
      "Google"
    ]
  },
  {
    "id": 364,
    "title": "Meeting room II",
    "slug": "meeting-room-ii",
    "difficulty": "easy",
    "category": "16. Heaps",
    "companies": [
      "Google",
      "Amazon",
      "Microsoft",
      "Adobe"
    ]
  },
  {
    "id": 365,
    "title": "Minimum cost to hire k workers",
    "slug": "minimum-cost-to-hire-k-workers",
    "difficulty": "easy",
    "category": "16. Heaps",
    "companies": [
      "Microsoft",
      "Adobe",
      "PhonePe"
    ]
  },
  {
    "id": 366,
    "title": "Minimum num of CPU",
    "slug": "minimum-num-of-cpu",
    "difficulty": "easy",
    "category": "16. Heaps",
    "companies": [
      "TCS",
      "Adobe"
    ]
  },
  {
    "id": 367,
    "title": "Minimum num of refueling stops",
    "slug": "minimum-num-of-refueling-stops",
    "difficulty": "easy",
    "category": "16. Heaps",
    "companies": [
      "Google",
      "Razorpay",
      "PhonePe",
      "Swiggy"
    ]
  },
  {
    "id": 368,
    "title": "Implement trie",
    "slug": "implement-trie",
    "difficulty": "hard",
    "category": "17. Trie",
    "companies": [
      "TCS",
      "Google",
      "Microsoft",
      "Salesforce"
    ]
  },
  {
    "id": 369,
    "title": "Search suggestions system",
    "slug": "search-suggestions-system",
    "difficulty": "hard",
    "category": "17. Trie",
    "companies": [
      "Zomato",
      "TCS",
      "Google"
    ]
  },
  {
    "id": 370,
    "title": "Replace words",
    "slug": "replace-words",
    "difficulty": "hard",
    "category": "17. Trie",
    "companies": [
      "Flipkart",
      "PhonePe",
      "Swiggy"
    ]
  },
  {
    "id": 371,
    "title": "Design add and search words",
    "slug": "design-add-and-search-words",
    "difficulty": "hard",
    "category": "17. Trie",
    "companies": [
      "Flipkart",
      "Amazon"
    ]
  },
  {
    "id": 372,
    "title": "Word search II",
    "slug": "word-search-ii",
    "difficulty": "hard",
    "category": "17. Trie",
    "companies": [
      "Infosys",
      "Salesforce",
      "PhonePe"
    ]
  },
  {
    "id": 373,
    "title": "Stream of characters",
    "slug": "stream-of-characters",
    "difficulty": "hard",
    "category": "17. Trie",
    "companies": [
      "Swiggy",
      "Infosys",
      "Google",
      "Amazon"
    ]
  },
  {
    "id": 374,
    "title": "Implement Atoi",
    "slug": "implement-atoi",
    "difficulty": "easy",
    "category": "18. String",
    "companies": [
      "PhonePe",
      "Razorpay",
      "Amazon"
    ]
  },
  {
    "id": 375,
    "title": "Count and say",
    "slug": "count-and-say",
    "difficulty": "easy",
    "category": "18. String",
    "companies": [
      "Flipkart",
      "Swiggy"
    ]
  },
  {
    "id": 376,
    "title": "Minimum bracket reversals",
    "slug": "minimum-bracket-reversals",
    "difficulty": "easy",
    "category": "18. String",
    "companies": [
      "Razorpay",
      "Flipkart"
    ]
  },
  {
    "id": 377,
    "title": "Rabin karp algo",
    "slug": "rabin-karp-algo",
    "difficulty": "easy",
    "category": "18. String",
    "companies": [
      "Google",
      "Amazon"
    ]
  },
  {
    "id": 378,
    "title": "Boyer moore algo",
    "slug": "boyer-moore-algo",
    "difficulty": "easy",
    "category": "18. String",
    "companies": [
      "Amazon",
      "Swiggy",
      "Google"
    ]
  },
  {
    "id": 379,
    "title": "KMP algo",
    "slug": "kmp-algo",
    "difficulty": "easy",
    "category": "18. String",
    "companies": [
      "Google",
      "Infosys",
      "Amazon",
      "Zomato"
    ]
  },
  {
    "id": 380,
    "title": "Longest happy prefix",
    "slug": "longest-happy-prefix",
    "difficulty": "easy",
    "category": "18. String",
    "companies": [
      "Flipkart",
      "Zomato",
      "Salesforce",
      "Amazon"
    ]
  },
  {
    "id": 381,
    "title": "Remove all adjacent duplicates",
    "slug": "remove-all-adjacent-duplicates",
    "difficulty": "easy",
    "category": "18. String",
    "companies": [
      "PhonePe",
      "Razorpay",
      "Adobe",
      "Salesforce"
    ]
  },
  {
    "id": 382,
    "title": "Hashing in strings",
    "slug": "hashing-in-strings",
    "difficulty": "easy",
    "category": "18. String",
    "companies": [
      "Flipkart",
      "Zomato"
    ]
  },
  {
    "id": 383,
    "title": "Print all anagrams",
    "slug": "print-all-anagrams",
    "difficulty": "easy",
    "category": "18. String",
    "companies": [
      "Swiggy",
      "TCS",
      "Infosys",
      "Google"
    ]
  },
  {
    "id": 384,
    "title": "Z - Function",
    "slug": "z-function",
    "difficulty": "easy",
    "category": "18. String",
    "companies": [
      "Zomato",
      "Google",
      "Razorpay"
    ]
  },
  {
    "id": 385,
    "title": "Shortest palindrome",
    "slug": "shortest-palindrome",
    "difficulty": "easy",
    "category": "18. String",
    "companies": [
      "Razorpay",
      "Salesforce",
      "Zomato"
    ]
  },
  {
    "id": 386,
    "title": "Circle of strings",
    "slug": "circle-of-strings",
    "difficulty": "easy",
    "category": "18. String",
    "companies": [
      "Amazon",
      "Salesforce"
    ]
  },
  {
    "id": 387,
    "title": "Roman numerals to decimals",
    "slug": "roman-numerals-to-decimals",
    "difficulty": "easy",
    "category": "18. String",
    "companies": [
      "Flipkart",
      "Salesforce",
      "TCS"
    ]
  }
];
