import unittest
from fastapi.testclient import TestClient
from main import app

class ApiTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.client = TestClient(app)

    def test_health_and_catalog(self):
        self.assertEqual(self.client.get('/api/health').status_code, 200)
        catalog = self.client.get('/api/algorithms').json()
        self.assertEqual(catalog['engine'], 'python')
        self.assertIn('binary', catalog['searching'])

    def test_sort_and_search_routes(self):
        sorted_result = self.client.post('/api/lab/sort', json={
            'algorithm': 'merge', 'values': [8, -2, 5, 1]
        })
        self.assertEqual(sorted_result.status_code, 200)
        self.assertEqual(sorted_result.json()['sortedArray'], [-2, 1, 5, 8])
        search = self.client.post('/api/lab/search/binary', json={
            'values': [8, 1, 5], 'target': 5, 'autoSort': True
        })
        self.assertEqual(search.status_code, 200)
        self.assertTrue(search.json()['found'])
        self.assertTrue(search.json()['sortedForSearch'])

    def test_six_algorithm_comparison(self):
        response = self.client.post('/api/lab/compare', json={
            'values': [9, 2, 5, 2, -1],
            'algorithms': ['linear', 'binary', 'bubble', 'selection', 'merge', 'quick'],
            'target': 5, 'runs': 2
        })
        self.assertEqual(response.status_code, 200, response.text)
        self.assertEqual(len(response.json()['results']), 6)

    def test_structure_operation_and_validation(self):
        response = self.client.post('/api/structures/operate', json={
            'structure': 'tree', 'operation': 'insert', 'state': None, 'value': 10
        })
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json()['state']['value'], 10)
        invalid = self.client.post('/api/structures/operate', json={
            'structure': 'stack', 'operation': 'pop', 'state': []
        })
        self.assertEqual(invalid.status_code, 400)

if __name__ == '__main__':
    unittest.main()
