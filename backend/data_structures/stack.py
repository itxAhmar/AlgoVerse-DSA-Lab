CAPACITY = 8

def operate(state, operation, value=None):
    items = list(state or [])
    if operation == "push":
        if len(items) >= CAPACITY:
            raise ValueError(f"Stack overflow: maximum capacity is {CAPACITY} items.")
        items.append(value)
        message = f"Pushed {value} onto the stack."
    elif operation == "pop":
        if not items:
            raise ValueError("Stack underflow: there is nothing to pop.")
        removed = items.pop()
        message = f"Popped {removed} from the stack."
    elif operation == "peek":
        if not items:
            raise ValueError("The stack is empty.")
        removed = items[-1]
        message = f"Top element is {removed}."
    else:
        raise ValueError("Unsupported stack operation.")
    return {"state": items, "top": items[-1] if items else None, "capacity": CAPACITY, "message": message}
