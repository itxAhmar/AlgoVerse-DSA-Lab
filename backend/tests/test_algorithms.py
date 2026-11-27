import unittest
from algorithms.searching import linear_search, binary_search
from algorithms.sorting import SORTERS

class AlgorithmTests(unittest.TestCase):
    def test_searches(self):
        data=[9, 2, 5, 2, -1]
        self.assertEqual(linear_search(data, 5)["index"], 2)
        result=binary_search(data, 5, True)
        self.assertTrue(result["found"])
        self.assertEqual(result["arrayUsed"], [-1,2,2,5,9])
        self.assertFalse(binary_search(data, 44, True)["found"])

    def test_all_sorts(self):
        data=[7, -1, 7, 3, 0, 12, -8]
        for name, sorter in SORTERS.items():
            with self.subTest(name=name):
                result=sorter(data)
                self.assertEqual(result["sortedArray"], sorted(data))
                self.assertEqual(data, [7, -1, 7, 3, 0, 12, -8])
                self.assertIn("comparisons", result["metrics"])
                self.assertIn("steps", result)

if __name__ == "__main__": unittest.main()
