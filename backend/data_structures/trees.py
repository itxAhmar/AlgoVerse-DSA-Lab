def _insert(root, value):
    if root is None:
        return {"value": value, "left": None, "right": None}
    if value < root["value"]:
        root["left"] = _insert(root["left"], value)
    elif value > root["value"]:
        root["right"] = _insert(root["right"], value)
    return root


def _minimum(node):
    while node and node["left"] is not None:
        node = node["left"]
    return node


def _delete(root, value):
    if root is None:
        return None, False
    removed = False
    if value < root["value"]:
        root["left"], removed = _delete(root["left"], value)
    elif value > root["value"]:
        root["right"], removed = _delete(root["right"], value)
    else:
        removed = True
        if root["left"] is None:
            return root["right"], True
        if root["right"] is None:
            return root["left"], True
        successor = _minimum(root["right"])
        root["value"] = successor["value"]
        root["right"], _ = _delete(root["right"], successor["value"])
    return root, removed


def _traverse(root, order, result):
    if root is None:
        return
    if order == "preorder":
        result.append(root["value"])
    _traverse(root["left"], order, result)
    if order == "inorder":
        result.append(root["value"])
    _traverse(root["right"], order, result)
    if order == "postorder":
        result.append(root["value"])


def operate(state, operation, value=None):
    root = state
    if operation == "insert":
        root = _insert(root, value)
        message = f"Inserted {value} into the BST (duplicate values are ignored)."
    elif operation == "delete":
        root, removed = _delete(root, value)
        if not removed:
            raise ValueError(f"Value {value} does not exist in this tree.")
        message = f"Deleted {value} from the BST and preserved its ordering."
    elif operation in ("inorder", "preorder", "postorder"):
        result = []
        _traverse(root, operation, result)
        return {"state": root, "traversal": result, "message": f"{operation.title()} traversal completed."}
    elif operation == "reset":
        root = None
        message = "Tree cleared."
    else:
        raise ValueError("Unsupported tree operation.")
    return {"state": root, "message": message}
