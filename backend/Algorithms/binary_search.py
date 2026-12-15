"""Binary Search - Smart DS Tutor. Time: O(log n), Space: O(1)."""

def binary_search(data,target):
    a=sorted(data); steps=[]; comp=0; lo=0; hi=len(a)-1
    while lo<=hi:
        mid=(lo+hi)//2; comp+=1; steps.append(mid)
        if a[mid]==target:
            return {"found":True,"index":mid,"sorted":a,"steps":steps,"comparisons":comp,"swaps":0}
        if a[mid]<target: lo=mid+1
        else: hi=mid-1
    return {"found":False,"index":-1,"sorted":a,"steps":steps,"comparisons":comp,"swaps":0}
