from ..recorder import Recorder

def merge_sort(values: list[int]) -> dict:
    rec = Recorder(values.copy()); n = len(rec.values)
    rec.auxiliary_space = n
    def divide(left: int, right: int, depth: int) -> None:
        rec.max_recursion_depth = max(rec.max_recursion_depth, depth)
        if right-left <= 1: return
        middle = (left+right)//2
        rec.record("divide", [left,middle,right-1], message=f"Split range {left}–{right-1} at {middle}.")
        divide(left,middle,depth+1); divide(middle,right,depth+1)
        a=rec.values[left:middle]; b=rec.values[middle:right]
        i=j=0; merged=[]
        while i<len(a) and j<len(b):
            rec.comparisons += 1; rec.iterations += 1
            if a[i] <= b[j]: merged.append(a[i]); i+=1
            else: merged.append(b[j]); j+=1
        merged.extend(a[i:]); merged.extend(b[j:])
        rec.values[left:right] = merged; rec.writes += len(merged)
        rec.record("merge", list(range(left,right)), message=f"Merge sorted ranges into positions {left}–{right-1}.")
    divide(0,n,1)
    return rec.result("merge")
