"""Quick Sort - Smart DS Tutor. Time: O(n log n), Space: O(log n)."""

def quick_sort(data):
    a=list(data); steps=[]; comp=[0]; swaps=[0]
    def qs(lo,hi):
        if lo>=hi: return
        pivot=a[hi]; i=lo
        for j in range(lo,hi):
            comp[0]+=1
            if a[j]<=pivot:
                a[i],a[j]=a[j],a[i]; swaps[0]+=1; i+=1
        a[i],a[hi]=a[hi],a[i]; swaps[0]+=1; steps.append(list(a))
        qs(lo,i-1); qs(i+1,hi)
    qs(0,len(a)-1)
    return {"sorted":a,"steps":steps,"comparisons":comp[0],"swaps":swaps[0]}
