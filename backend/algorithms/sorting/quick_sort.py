from ..recorder import Recorder

def quick_sort(values: list[int]) -> dict:
    rec = Recorder(values.copy()); n = len(rec.values)
    def partition(low: int, high: int, depth: int) -> int:
        rec.max_recursion_depth=max(rec.max_recursion_depth,depth)
        pivot=rec.values[high]; i=low-1
        rec.record("pivot", [high], message=f"Choose {pivot} as pivot.")
        for j in range(low,high):
            rec.comparisons += 1; rec.iterations += 1
            rec.record("compare", [j,high], message=f"Compare {rec.values[j]} with pivot {pivot}.")
            if rec.values[j] <= pivot:
                i+=1
                if i!=j:
                    rec.values[i],rec.values[j]=rec.values[j],rec.values[i]
                    rec.swaps+=1; rec.writes+=2
                    rec.record("swap", [i,j], message="Move a value into the lower partition.")
        if i+1 != high:
            rec.values[i+1],rec.values[high]=rec.values[high],rec.values[i+1]
            rec.swaps+=1; rec.writes+=2
        rec.record("partition", [i+1], message=f"Pivot {pivot} is now in its final position.")
        return i+1
    def sort(low: int, high: int, depth: int) -> None:
        rec.max_recursion_depth=max(rec.max_recursion_depth,depth)
        if low<high:
            p=partition(low,high,depth)
            sort(low,p-1,depth+1); sort(p+1,high,depth+1)
    sort(0,n-1,1)
    rec.auxiliary_space = rec.max_recursion_depth
    return rec.result("quick")
