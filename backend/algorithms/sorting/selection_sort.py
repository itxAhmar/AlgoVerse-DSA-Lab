from ..recorder import Recorder

def selection_sort(values: list[int]) -> dict:
    rec = Recorder(values.copy()); n = len(rec.values)
    for i in range(n):
        minimum = i
        for j in range(i+1,n):
            rec.comparisons += 1; rec.iterations += 1
            rec.record("compare", [minimum,j], passNumber=i+1, message=f"Compare candidate {rec.values[j]} with current minimum {rec.values[minimum]}.")
            if rec.values[j] < rec.values[minimum]: minimum = j
        rec.record("minimum", [minimum], passNumber=i+1, message=f"Minimum for this pass is {rec.values[minimum]}.")
        if minimum != i:
            rec.values[i], rec.values[minimum] = rec.values[minimum], rec.values[i]
            rec.swaps += 1; rec.writes += 2
            rec.record("swap", [i,minimum], passNumber=i+1, message="Place the minimum at the start of the unsorted region.")
        rec.record("pass", [i], passNumber=i+1, message=f"Position {i} is finalized.")
    return rec.result("selection")
