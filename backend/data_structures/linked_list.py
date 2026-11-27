def operate(state, operation, value=None, index=None, mode="singly"):
    nodes=list(state or [])
    if operation in ("insert", "append"):
        i=len(nodes) if index is None else max(0,min(len(nodes),int(index)))
        nodes.insert(i,value); message=f"Inserted {value} at position {i}."
    elif operation == "delete":
        if not nodes: raise ValueError("The linked list is empty.")
        i=len(nodes)-1 if index is None else int(index)
        if i<0 or i>=len(nodes): raise ValueError("Position is outside the list.")
        removed=nodes.pop(i); message=f"Removed node {removed} at position {i}."
    elif operation == "traverse": message="Traversed the linked nodes in order."
    else: raise ValueError("Unsupported linked-list operation.")
    links=[]
    for i,node in enumerate(nodes):
        links.append({"value":node,"next":(i+1)%len(nodes) if mode=="circular" and nodes else (i+1 if i<len(nodes)-1 else None),
                      "prev":i-1 if mode=="doubly" and i>0 else (None if mode=="doubly" else None)})
    return {"state":nodes,"links":links,"message":message,"mode":mode}
