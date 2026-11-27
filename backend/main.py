"""AlgoVerse API — Python is the source of truth for algorithm execution."""
from __future__ import annotations
from statistics import mean
from typing import Any, Literal
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field, field_validator
from algorithms.searching import linear_search, binary_search
from algorithms.sorting import SORTERS
from data_structures import array_ds, linked_list, stack, queue, trees, graphs

app = FastAPI(
    title="AlgoVerse API",
    description="Step-recorded searching, sorting, benchmarking and data-structure operations.",
    version="1.0.0",
)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["*"],
)

class ValuesRequest(BaseModel):
    values: list[int] = Field(min_length=0, max_length=500)
    @field_validator("values")
    @classmethod
    def values_are_bounded(cls, values: list[int]) -> list[int]:
        if any(abs(v) > 1_000_000 for v in values):
            raise ValueError("Values must be between -1,000,000 and 1,000,000.")
        return values

class SearchRequest(ValuesRequest):
    target: int
    autoSort: bool = True

class SortRequest(ValuesRequest):
    algorithm: Literal["bubble", "selection", "merge", "quick"]

class RaceRequest(ValuesRequest):
    algorithms: list[Literal["bubble", "selection", "merge", "quick"]] = Field(min_length=2, max_length=4)
    runs: int = Field(default=3, ge=1, le=9)

class ComparisonRequest(ValuesRequest):
    algorithms: list[Literal["linear", "binary", "bubble", "selection", "merge", "quick"]] = Field(min_length=2, max_length=6)
    target: int = 0
    autoSort: bool = True
    runs: int = Field(default=3, ge=1, le=9)

class StructureRequest(BaseModel):
    structure: Literal["array", "linked-list", "stack", "queue", "tree", "graph"]
    operation: str
    state: Any = None
    value: Any = None
    index: int | None = None
    mode: Literal["singly", "doubly", "circular"] = "singly"
    source: str | None = None
    target: str | None = None

@app.get("/api/health")
def health() -> dict[str, str]:
    return {"status": "ok", "engine": "python", "service": "AlgoVerse API"}

@app.get("/api/algorithms")
def algorithms() -> dict[str, Any]:
    return {"searching": ["linear", "binary"], "sorting": list(SORTERS.keys()),
            "engine": "python", "stepRecording": True}

@app.post("/api/lab/search/{algorithm}")
def run_search(algorithm: Literal["linear", "binary"], payload: SearchRequest) -> dict[str, Any]:
    try:
        if algorithm == "linear":
            return linear_search(payload.values, payload.target)
        return binary_search(payload.values, payload.target, payload.autoSort)
    except Exception as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc

@app.post("/api/lab/sort")
def sort_lab(payload: SortRequest) -> dict[str, Any]:
    try:
        return SORTERS[payload.algorithm](payload.values)
    except Exception as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc

@app.post("/api/lab/race")
def algorithm_race(payload: RaceRequest) -> dict[str, Any]:
    try:
        results = []
        for algorithm in dict.fromkeys(payload.algorithms):
            timing_samples = []
            first_result = None
            for _ in range(payload.runs):
                run = SORTERS[algorithm](payload.values)
                timing_samples.append(float(run["metrics"]["executionTimeMs"]))
                if first_result is None:
                    first_result = run
            assert first_result is not None
            first_result["metrics"]["meanExecutionTimeMs"] = round(mean(timing_samples), 4)
            first_result["metrics"]["benchmarkRuns"] = payload.runs
            first_result["metrics"]["timingSamplesMs"] = [round(x, 4) for x in timing_samples]
            results.append(first_result)
        winner = min(results, key=lambda item: item["metrics"]["meanExecutionTimeMs"])
        return {"results": results, "winner": winner["algorithm"],
                "note": "Timing is hardware- and load-dependent; operation counts are more stable for small datasets."}
    except Exception as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc

@app.post("/api/lab/compare")
def compare_algorithms(payload: ComparisonRequest) -> dict[str, Any]:
    try:
        results = []
        for algorithm in dict.fromkeys(payload.algorithms):
            samples = []
            first_result = None
            for _ in range(payload.runs):
                if algorithm == "linear":
                    current = linear_search(payload.values, payload.target)
                elif algorithm == "binary":
                    current = binary_search(payload.values, payload.target, payload.autoSort)
                else:
                    current = SORTERS[algorithm](payload.values)
                samples.append(float(current["metrics"]["executionTimeMs"]))
                if first_result is None:
                    first_result = current
            assert first_result is not None
            metrics = first_result["metrics"]
            metrics.setdefault("swaps", 0)
            metrics.setdefault("arrayWrites", 0)
            metrics["meanExecutionTimeMs"] = round(mean(samples), 4)
            metrics["benchmarkRuns"] = payload.runs
            first_result["taskType"] = "search" if algorithm in ("linear", "binary") else "sort"
            first_result["metrics"] = metrics
            results.append(first_result)
        return {
            "results": results,
            "runs": payload.runs,
            "note": "Search and sorting algorithms solve different tasks. Compare their own operation counts and complexity; do not treat cross-task runtime as a universal ranking. Binary Search auto-sorts a copy when enabled."
        }
    except Exception as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc

@app.post("/api/structures/operate")
def structure_operation(payload: StructureRequest) -> dict[str, Any]:
    try:
        args = (payload.state, payload.operation, payload.value, payload.index)
        if payload.structure == "array":
            return array_ds.operate(*args)
        if payload.structure == "linked-list":
            return linked_list.operate(*args, mode=payload.mode)
        if payload.structure == "stack":
            return stack.operate(payload.state, payload.operation, payload.value)
        if payload.structure == "queue":
            return queue.operate(payload.state, payload.operation, payload.value)
        if payload.structure == "tree":
            return trees.operate(payload.state, payload.operation, payload.value)
        return graphs.operate(payload.state, payload.operation, payload.source, payload.target, payload.value)
    except (ValueError, TypeError) as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="127.0.0.1", port=8000, reload=True)
