def operate(state, operation, value=None, index=None):
    arr = list(state or [])
    if operation == "insert":
        i = max(0, min(len(arr), int(index if index is not None else len(arr))))
        arr.insert(i, value); message=f"Inserted {value} at index {i}."
    elif operation == "delete":
        if not arr: raise ValueError("The array is empty.")
        i=int(index if index is not None else len(arr)-1)
        if i<0 or i>=len(arr): raise ValueError("Index is outside the array.")
        removed=arr.pop(i); message=f"Deleted {removed} from index {i}."
    elif operation == "update":
        i=int(index if index is not None else -1)
        if i<0 or i>=len(arr): raise ValueError("Index is outside the array.")
        old=arr[i]; arr[i]=value; message=f"Updated index {i}: {old} → {value}."
    elif operation == "search":
        i=arr.index(value) if value in arr else -1; message=f"Value found at index {i}." if i>=0 else "Value not found."
    elif operation == "traverse":
        i=-1; message="Array traversed from first to last element."
    else: raise ValueError("Unsupported array operation.")
    return {"state":arr,"resultIndex":i,"message":message}
