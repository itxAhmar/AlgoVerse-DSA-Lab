"""Merge Sort - Smart DS Tutor. Time: O(n log n), Space: O(n)."""

def merge_sort(data):
    a=list(data); steps=[]; comp=[0]; writes=[0]
    def sort(arr):
        if len(arr)<=1: return arr
        mid=len(arr)//2; left=sort(arr[:mid]); right=sort(arr[mid:])
        out=[]; i=j=0
        while i<len(left) and j<len(right):
            comp[0]+=1
            if left[i]<=right[j]: out.append(left[i]); i+=1
            else: out.append(right[j]); j+=1
            writes[0]+=1
        out+=left[i:]+right[j:]; writes[0]+=len(left[i:]+right[j:])
        steps.append(list(out)); return out
    result=sort(a)
    return {"sorted":result,"steps":steps,"comparisons":comp[0],"swaps":writes[0]}
