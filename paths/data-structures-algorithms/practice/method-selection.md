# Method selection laboratory

Run `python -m unittest -v test_method_selection.py` next to the existing algorithms.py and advanced_algorithms.py. Four test methods compare different objectives, and they check 130 coin cases independently.

First compare the direct edge from A to B, which costs 9, with the route through C, whose two edges cost 1 each. BFS finds the route with one hop. Weighted shortest-path search finds the route that costs 2. Then make a target of 6 with coins worth 1, 3 and 4. Greedy selection uses three coins, and dynamic programming finds two. Coins worth 4 and 6 cannot make 3. Any set of denominations can make 0 with no coins.

For an extension on your own, implement the route problem with one discount described in Algorithm review. Return the lowest cost, or None. Treat whether the discount is still available as part of the state, and allow it to be used at most once. Compare against an exhaustive search of simple state paths on tiny graphs. The reference does not solve this new problem, and its passing checks do not include it.

The graph functions assume the documented contracts for finite graphs and weights. This lab does not benchmark huge targets, and timings cannot prove an asymptotic bound.
