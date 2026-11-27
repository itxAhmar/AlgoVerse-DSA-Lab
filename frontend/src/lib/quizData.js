// Quiz bank. Every question is answered from the real algorithms in this project
// (bubble/selection/merge/quick, linear/binary search, stack/queue/BST).
export const QUIZ_QUESTIONS = [
  { id: 'q1', difficulty: 'Easy', topic: 'Bubble sort', q: 'Bubble sort compares [4, 2, 7] from left to right. What happens in the first comparison?', options: ['4 and 2 are swapped', '2 and 7 are swapped', 'No swap occurs', 'The array is reversed'], answer: 0, why: 'The first pair is 4 and 2. Because 4 is greater than 2, bubble sort swaps the adjacent values.' },
  { id: 'q2', difficulty: 'Easy', topic: 'Quick sort', q: 'Quick sort uses the last element as its pivot. What is the pivot in [5, 2, 8, 1]?', options: ['5', '2', '8', '1'], answer: 3, why: 'This implementation selects the last array element as the pivot, so the pivot is 1.' },
  { id: 'q3', difficulty: 'Easy', topic: 'Binary search', q: 'Binary search checks the midpoint of [3, 7, 11, 16, 21]. The target is 18. Which half remains?', options: ['Left half', 'Right half', 'Both halves', 'No half'], answer: 1, why: 'The midpoint value is 11. Since 18 is greater, the next search range is the right half.' },
  { id: 'q4', difficulty: 'Easy', topic: 'Searching', q: 'Which searching algorithm requires sorted input?', options: ['Linear search', 'Binary search', 'Both', 'Neither'], answer: 1, why: 'Binary search chooses a midpoint and discards half the search range. That decision is only valid when values are ordered.' },
  { id: 'q5', difficulty: 'Medium', topic: 'Sorting', q: 'Which sorting algorithm is stable in this project?', options: ['Quick sort', 'Selection sort', 'Merge sort', 'None of these'], answer: 2, why: 'The merge operation preserves the relative order of equal values.' },
  { id: 'q6', difficulty: 'Medium', topic: 'Complexity', q: 'What is the average time complexity of merge sort?', options: ['O(n)', 'O(n log n)', 'O(n²)', 'O(log n)'], answer: 1, why: 'The array is divided into logarithmic levels and each level processes n total elements.' },
  { id: 'q7', difficulty: 'Easy', topic: 'Data structures', q: 'Which data structure follows LIFO?', options: ['Queue', 'Stack', 'Graph', 'Tree'], answer: 1, why: 'A stack removes the most recently pushed item first: Last In, First Out.' },
  { id: 'q8', difficulty: 'Easy', topic: 'Data structures', q: 'In a queue, which operation adds an item?', options: ['Pop', 'Dequeue', 'Enqueue', 'Peek'], answer: 2, why: 'Enqueue inserts at the rear; dequeue removes from the front.' },
  { id: 'q9', difficulty: 'Hard', topic: 'Bubble sort · predict', q: 'Bubble sort runs on [5, 1, 4]. Predict the array after the FIRST full pass.', options: ['[1, 4, 5]', '[1, 5, 4]', '[5, 1, 4]', '[4, 1, 5]'], answer: 0, why: 'Pass 1: 5>1 swap → [1,5,4]; then 5>4 swap → [1,4,5]. The largest value bubbles to the end.' },
  { id: 'q10', difficulty: 'Hard', topic: 'Binary search · predict', q: 'Binary search for 7 in [1, 3, 5, 7, 9, 11]. What is the FIRST midpoint index checked?', options: ['0', '2', '3', '5'], answer: 1, why: 'low=0, high=5, mid=(0+5)//2=2, value 5. Since 7 > 5, the search continues in the right half.' },
  { id: 'q11', difficulty: 'Medium', topic: 'Selection sort · predict', q: 'Selection sort runs on [29, 10, 14, 37]. What is the first swap?', options: ['29 and 10 swap', '29 and 37 swap', '10 and 14 swap', 'No swap in pass 1'], answer: 0, why: 'The minimum of the whole array is 10 (index 1). Selection sort swaps it into position 0, giving [10, 29, 14, 37].' },
  { id: 'q12', difficulty: 'Medium', topic: 'Complexity', q: 'Which sorting algorithm in this lab can degrade to O(n²) in the worst case despite O(n log n) average?', options: ['Merge sort', 'Bubble sort', 'Quick sort', 'Selection sort'], answer: 2, why: 'Quick sort is O(n log n) on average, but a poor pivot (e.g. already-sorted input with a last-element pivot) makes it quadratic.' },
];

export const QUIZ_ACHIEVEMENTS = [
  { id: 'first-run', label: 'First run', detail: 'Complete one quiz attempt.', test: (best, attempts) => attempts >= 1 },
  { id: 'half', label: 'Halfway there', detail: 'Score at least 6 / 12 in one attempt.', test: (best) => best >= 6 },
  { id: 'sharp', label: 'Sharp mind', detail: 'Score at least 9 / 12 in one attempt.', test: (best) => best >= 9 },
  { id: 'perfect', label: 'Perfect run', detail: 'Score 12 / 12.', test: (best) => best >= 12 },
  { id: 'persistent', label: 'Persistent', detail: 'Attempt the quiz 3 times.', test: (best, attempts) => attempts >= 3 },
];
