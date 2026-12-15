"""Linear Search - Smart DS Tutor. Time: O(n), Space: O(1)."""

def linear_search(data,target):
    steps=[]; comp=0
    for i,v in enumerate(data):
        comp+=1; steps.append(i)
        if v==target:
            return {"found":True,"index":i,"steps":steps,"comparisons":comp,"swaps":0}
    return {"found":False,"index":-1,"steps":steps,"comparisons":comp,"swaps":0}
