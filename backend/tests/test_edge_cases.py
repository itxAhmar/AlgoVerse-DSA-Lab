"""Edge-case tests for AlgoVerse v2: empty, single, duplicates, negatives,
sorted / reverse-sorted input, target not found, binary-search modes."""
import unittest
from algorithms.searching import linear_search, binary_search
from algorithms.sorting import SORTERS
from data_structures import stack, queue, trees


class EdgeCaseTests(unittest.TestCase):
    def test_empty_input(self):
        self.assertEqual(linear_search([], 5)["found"], False)
        self.assertEqual(binary_search([], 5, True)["found"], False)
        for name, sorter in SORTERS.items():
            with self.subTest(sorter=name):
                self.assertEqual(sorter([])["sortedArray"], [])

    def test_single_element(self):
        self.assertEqual(linear_search([7], 7)["index"], 0)
        self.assertEqual(binary_search([7], 7, True)["index"], 0)
        self.assertFalse(binary_search([7], 3, True)["found"])
        for sorter in SORTERS.values():
            self.assertEqual(sorter([7])["sortedArray"], [7])

    def test_duplicates_and_negatives(self):
        data = [5, -3, 5, -3, 0, 5]
        for sorter in SORTERS.values():
            self.assertEqual(sorter(data)["sortedArray"], sorted(data))
        self.assertEqual(linear_search(data, 5)["index"], 0)
        self.assertTrue(binary_search(data, -3, True)["found"])

    def test_sorted_and_reverse_sorted(self):
        for data in ([1, 2, 3, 4, 5], [5, 4, 3, 2, 1]):
            for sorter in SORTERS.values():
                self.assertEqual(sorter(data)["sortedArray"], [1, 2, 3, 4, 5])

    def test_target_not_found(self):
        self.assertFalse(linear_search([1, 2, 3], 99)["found"])
        self.assertEqual(linear_search([1, 2, 3], 99)["index"], -1)
        self.assertFalse(binary_search([1, 2, 3], 99, True)["found"])

    def test_binary_unsorted_without_autosort(self):
        # autoSort=False must not silently sort: result is only valid for sorted input.
        result = binary_search([3, 1, 2], 2, False)
        self.assertFalse(result["sortedForSearch"])
        self.assertEqual(result["arrayUsed"], [3, 1, 2])

    def test_binary_preserves_original(self):
        data = [9, 2, 5]
        result = binary_search(data, 5, True)
        self.assertEqual(data, [9, 2, 5])
        self.assertEqual(result["originalArray"], [9, 2, 5])
        self.assertEqual(result["arrayUsed"], [2, 5, 9])

    def test_sort_does_not_mutate_input(self):
        data = [4, 1, 3, 1, 2]
        for sorter in SORTERS.values():
            sorter(data)
            self.assertEqual(data, [4, 1, 3, 1, 2])

    def test_sort_step_counts_sane(self):
        result = SORTERS["bubble"]([3, 2, 1])
        self.assertGreater(result["metrics"]["comparisons"], 0)
        self.assertGreater(result["metrics"]["swaps"], 0)
        self.assertTrue(result["steps"])
        self.assertEqual(result["steps"][-1]["array"], [1, 2, 3])

    def test_stack_and_queue_bounds(self):
        with self.assertRaisesRegex(ValueError, "underflow"):
            stack.operate([], "pop")
        with self.assertRaisesRegex(ValueError, "underflow"):
            queue.operate([], "dequeue")
        full = list(range(stack.CAPACITY))
        with self.assertRaisesRegex(ValueError, "overflow"):
            stack.operate(full, "push", 99)

    def test_bst_duplicate_ignored_and_delete_missing(self):
        root = trees.operate(None, "insert", 5)["state"]
        root = trees.operate(root, "insert", 5)["state"]
        self.assertEqual(trees.operate(root, "inorder")["traversal"], [5])
        with self.assertRaises(ValueError):
            trees.operate(root, "delete", 99)


if __name__ == "__main__":
    unittest.main()
