"""Bubble Sort - Smart DS Tutor. Time: O(n^2), Space: O(1)."""

def bubble_sort(data):
    a=list(data); steps=[]; comp=0; swaps=0
    for i in range(len(a)):
        for j in range(len(a)-i-1):
            comp+=1
            if a[j]>a[j+1]:
                a[j],a[j+1]=a[j+1],a[j]; swaps+=1
            steps.append(list(a))
    return {"sorted":a,"steps":steps,"comparisons":comp,"swaps":swaps}
