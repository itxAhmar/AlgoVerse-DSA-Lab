"""Selection Sort - Smart DS Tutor. Time: O(n^2), Space: O(1)."""

def selection_sort(data):
    a=list(data); steps=[]; comp=0; swaps=0
    for i in range(len(a)):
        m=i
        for j in range(i+1,len(a)):
            comp+=1
            if a[j]<a[m]: m=j
        if m!=i:
            a[i],a[m]=a[m],a[i]; swaps+=1
        steps.append(list(a))
    return {"sorted":a,"steps":steps,"comparisons":comp,"swaps":swaps}
