from .bubble_sort import bubble_sort
from .selection_sort import selection_sort
from .merge_sort import merge_sort
from .quick_sort import quick_sort

SORTERS = {
    "bubble": bubble_sort,
    "selection": selection_sort,
    "merge": merge_sort,
    "quick": quick_sort,
}
