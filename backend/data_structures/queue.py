def operate(state, operation, value=None):
    items = list(state or [])
    if operation in ("enqueue", "enqueue-rear"):
        items.append(value)
        message = f"Enqueued {value} at the rear."
    elif operation == "enqueue-front":
        items.insert(0, value)
        message = f"Enqueued {value} at the front."
    elif operation in ("dequeue", "dequeue-front"):
        if not items:
            raise ValueError("Queue underflow: there is nothing to dequeue.")
        removed = items.pop(0)
        message = f"Dequeued {removed} from the front."
    elif operation == "dequeue-rear":
        if not items:
            raise ValueError("Deque underflow: there is nothing to remove from the rear.")
        removed = items.pop()
        message = f"Removed {removed} from the rear."
    elif operation == "front":
        if not items:
            raise ValueError("The queue is empty.")
        removed = items[0]
        message = f"Front element is {removed}."
    elif operation == "rear":
        if not items:
            raise ValueError("The queue is empty.")
        removed = items[-1]
        message = f"Rear element is {removed}."
    else:
        raise ValueError("Unsupported queue/deque operation.")
    return {"state": items, "front": items[0] if items else None,
            "rear": items[-1] if items else None, "message": message}
