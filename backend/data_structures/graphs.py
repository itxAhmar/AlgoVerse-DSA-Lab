from collections import deque

def operate(state, operation, source=None, target=None, value=None):
    graph={str(k):list(v) for k,v in (state or {}).items()}
    if operation=="add-vertex":
        name=str(value)
        if name in graph: raise ValueError("That vertex already exists.")
        graph[name]=[]; message=f"Added vertex {name}."
    elif operation=="add-edge":
        a,b=str(source),str(target)
        if a not in graph or b not in graph: raise ValueError("Both vertices must exist before adding an edge.")
        if b not in graph[a]: graph[a].append(b)
        if a not in graph[b]: graph[b].append(a)
        message=f"Added undirected edge {a} — {b}."
    elif operation in ("bfs","dfs"):
        start=str(source)
        if start not in graph: raise ValueError("Choose an existing start vertex.")
        seen=set(); order=[]
        if operation=="bfs":
            q=deque([start]); seen.add(start)
            while q:
                cur=q.popleft(); order.append(cur)
                for nxt in graph[cur]:
                    if nxt not in seen: seen.add(nxt); q.append(nxt)
        else:
            stack=[start]
            while stack:
                cur=stack.pop()
                if cur in seen: continue
                seen.add(cur); order.append(cur)
                stack.extend(reversed(graph[cur]))
        return {"state":graph,"traversal":order,"message":f"{operation.upper()} visits: {' → '.join(order)}."}
    elif operation=="reset": graph={}; message="Graph cleared."
    else: raise ValueError("Unsupported graph operation.")
    return {"state":graph,"message":message}
