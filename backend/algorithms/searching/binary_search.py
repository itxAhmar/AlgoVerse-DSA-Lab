from time import perf_counter
from typing import Any

def binary_search(values: list[int], target: int, auto_sort: bool = True) -> dict[str, Any]:
    original = values.copy()
    was_sorted = all(original[i] <= original[i+1] for i in range(len(original)-1))
    arr = original.copy() if was_sorted or not auto_sort else sorted(original)
    sorted_for_search = not was_sorted and auto_sort
    steps = []
    comparisons = 0
    started = perf_counter()
    low, high, found = 0, len(arr)-1, -1
    while low <= high:
        mid = (low + high) // 2
        comparisons += 1
        steps.append({"type":"midpoint", "indices":[low, mid, high], "array":arr.copy(),
                      "message":f"Check midpoint {mid}: {arr[mid]} (range {low}–{high})."})
        if arr[mid] == target:
            found = mid
            steps.append({"type":"found", "indices":[mid], "array":arr.copy(), "message":f"Target found at sorted index {mid}."})
            break
        if arr[mid] < target:
            low = mid + 1
            steps.append({"type":"discard-left", "indices":[low-1], "array":arr.copy(), "message":"Discard the left half."})
        else:
            high = mid - 1
            steps.append({"type":"discard-right", "indices":[high+1], "array":arr.copy(), "message":"Discard the right half."})
    if found < 0:
        steps.append({"type":"not-found", "indices":[], "array":arr.copy(), "message":f"Target {target} was not found."})
    return {"algorithm":"binary", "found":found >= 0, "index":found, "steps":steps,
            "arrayUsed":arr, "sortedForSearch":sorted_for_search, "originalArray":original,
            "metrics":{"comparisons":comparisons,"iterations":comparisons,
                        "executionTimeMs":round((perf_counter()-started)*1000,4),"arrayWrites":0}}
