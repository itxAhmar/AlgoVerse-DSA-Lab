from ..recorder import Recorder

def bubble_sort(values: list[int]) -> dict:
    rec = Recorder(values.copy())
    n = len(rec.values)
    for i in range(n):
        swapped = False
        for j in range(n-i-1):
            rec.comparisons += 1; rec.iterations += 1
            rec.record("compare", [j,j+1], passNumber=i+1, message=f"Compare {rec.values[j]} and {rec.values[j+1]}.")
            if rec.values[j] > rec.values[j+1]:
                rec.values[j], rec.values[j+1] = rec.values[j+1], rec.values[j]
                rec.swaps += 1; rec.writes += 2; swapped = True
                rec.record("swap", [j,j+1], passNumber=i+1, message="Swap the adjacent values.")
        rec.record("pass", [], passNumber=i+1, message=f"Pass {i+1} complete.")
        if not swapped: break
    return rec.result("bubble")
