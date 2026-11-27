from time import perf_counter
from typing import Any

def linear_search(values: list[int], target: int) -> dict[str, Any]:
    arr = values.copy()
    steps = []
    comparisons = 0
    started = perf_counter()
    found_index = -1
    for index, value in enumerate(arr):
        comparisons += 1
        steps.append({"type": "compare", "indices": [index], "array": arr.copy(), "message": f"Compare index {index}: {value} with target {target}."})
        if value == target:
            found_index = index
            steps.append({"type": "found", "indices": [index], "array": arr.copy(), "message": f"Target found at index {index}."})
            break
    if found_index < 0:
        steps.append({"type": "not-found", "indices": [], "array": arr.copy(), "message": f"Target {target} is not in this dataset."})
    return {"algorithm": "linear", "found": found_index >= 0, "index": found_index, "steps": steps,
            "metrics": {"comparisons": comparisons, "iterations": comparisons,
                         "executionTimeMs": round((perf_counter()-started)*1000, 4), "arrayWrites": 0}}
