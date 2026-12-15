"""Insertion Sort - Smart DS Tutor. Time: O(n^2), Space: O(1)."""

def insertion_sort(data):
    a=list(data); steps=[]; comp=0; swaps=0
    for i in range(1,len(a)):
        key=a[i]; j=i-1
        while j>=0:
            comp+=1
            if a[j]<=key: break
            a[j+1]=a[j]; swaps+=1; j-=1
        a[j+1]=key; steps.append(list(a))
    return {"sorted":a,"steps":steps,"comparisons":comp,"swaps":swaps}
