import unittest
from data_structures import array_ds, linked_list, stack, queue, trees, graphs

class StructureTests(unittest.TestCase):
    def test_array_operations(self):
        result = array_ds.operate([1, 3], 'insert', 2, 1)
        self.assertEqual(result['state'], [1, 2, 3])
        result = array_ds.operate(result['state'], 'delete', index=0)
        self.assertEqual(result['state'], [2, 3])

    def test_linked_list_modes(self):
        result = linked_list.operate([1, 3], 'insert', 2, 1, mode='circular')
        self.assertEqual(result['state'], [1, 2, 3])
        self.assertEqual(result['links'][-1]['next'], 0)
        result = linked_list.operate(result['state'], 'delete', index=1, mode='doubly')
        self.assertEqual(result['state'], [1, 3])

    def test_stack_lifo_and_bounds(self):
        data = []
        for value in range(stack.CAPACITY): data = stack.operate(data, 'push', value)['state']
        with self.assertRaisesRegex(ValueError, 'overflow'):
            stack.operate(data, 'push', 9)
        self.assertEqual(stack.operate(data, 'pop')['state'][-1], stack.CAPACITY - 2)
        with self.assertRaisesRegex(ValueError, 'underflow'):
            stack.operate([], 'pop')

    def test_queue_and_deque(self):
        data = queue.operate([2], 'enqueue-front', 1)['state']
        data = queue.operate(data, 'enqueue', 3)['state']
        self.assertEqual(data, [1, 2, 3])
        self.assertEqual(queue.operate(data, 'dequeue-rear')['state'], [1, 2])

    def test_bst_insert_delete_traversal(self):
        root = None
        for value in [8, 3, 10, 1, 6, 14, 4, 7, 13]:
            root = trees.operate(root, 'insert', value)['state']
        self.assertEqual(trees.operate(root, 'inorder')['traversal'], [1,3,4,6,7,8,10,13,14])
        root = trees.operate(root, 'delete', 3)['state']
        self.assertEqual(trees.operate(root, 'inorder')['traversal'], [1,4,6,7,8,10,13,14])

    def test_graph_bfs_dfs(self):
        graph = {'A':['B','C'], 'B':['A'], 'C':['A']}
        self.assertEqual(graphs.operate(graph, 'bfs', source='A')['traversal'], ['A','B','C'])
        self.assertEqual(graphs.operate(graph, 'dfs', source='A')['traversal'], ['A','B','C'])

if __name__ == '__main__': unittest.main()
