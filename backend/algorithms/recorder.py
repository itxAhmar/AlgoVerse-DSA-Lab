"""Shared immutable-step recording and metric helpers."""
from __future__ import annotations
from dataclasses import dataclass, field
from time import perf_counter
from typing import Any

@dataclass
class Recorder:
    values: list[int]
    started: float = field(default_factory=perf_counter)
    steps: list[dict[str, Any]] = field(default_factory=list)
    comparisons: int = 0
    swaps: int = 0
    writes: int = 0
    iterations: int = 0
    max_recursion_depth: int = 0
    auxiliary_space: int = 0

    def record(self, event: str, indices: list[int] | None = None, **extra: Any) -> None:
        # Cap snapshots to protect the API on large classroom datasets.
        if len(self.steps) < 6000:
            self.steps.append({
                "type": event,
                "indices": indices or [],
                "array": self.values.copy(),
                **extra,
            })

    def metrics(self) -> dict[str, int | float]:
        return {
            "comparisons": self.comparisons,
            "swaps": self.swaps,
            "arrayWrites": self.writes,
            "iterations": self.iterations,
            "executionTimeMs": round((perf_counter() - self.started) * 1000, 4),
            "maxRecursionDepth": self.max_recursion_depth,
            "auxiliarySpace": self.auxiliary_space,
        }

    def result(self, algorithm: str) -> dict[str, Any]:
        return {
            "algorithm": algorithm,
            "sortedArray": self.values,
            "steps": self.steps,
            "metrics": self.metrics(),
            "stepLimitReached": len(self.steps) >= 6000,
        }
