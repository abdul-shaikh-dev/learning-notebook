# Advanced algorithm reasoning and feedback

Run `python -m unittest -v test_advanced_oracles.py` from this directory. The original reference checks still run when `advanced_algorithms.py` is imported. Use these tests after you write your own solutions too. Change the import to your module and keep the same function contracts.

## Dijkstra invariant and counterexample

Just before an entry with the current minimum distance leaves the heap, it is the cheapest known route through the edges explored so far. With nonnegative weights, a route through any unprocessed vertex cannot improve a settled minimum. Reaching that vertex already costs at least the popped distance, and the remaining edge adds at least zero. A stale heap entry is skipped, because a better entry was inserted later.

Trace the edges from A to B with cost 8, A to C with cost 2, and C to B with cost 1. After A is processed, the best known costs are 8 for B and 2 for C. Pop C and improve the cost for B to 3. The old B=8 entry stays in the heap, but it is stale. A plausible wrong algorithm marks B as final when it first finds it, and returns 8. Negative edges break the proof, because a later negative edge could improve a settled vertex. So this function rejects them.

The independent oracle for small graphs relaxes every edge again and again, up to V−1 times. It picks edges by a different rule, so it helps find bugs that a second copy of the heap algorithm would share. The cases include zero edges, unreachable vertices, competing routes and the rejection of a negative edge. These bounded cases do not prove correctness for every graph.

## Knapsack recurrence and counterexample

Let F(i,c) be the best value using only the first i items at capacity c. When the item fits, F(i,c)=max(F(i−1,c), F(i−1,c−weight_i)+value_i). Otherwise F(i,c)=F(i−1,c). The first branch skips the item, and the second takes it once. A one-dimensional implementation visits capacities *downward*, so that `dp[c-weight]` still holds the result for the previous items. With one item (weight 2, value 3) and capacity 4, an upward loop would read its own new value and wrongly return 6. The correct 0/1 answer is 3.

The oracle lists every subset, including the empty one. So it can check negative values and repeated equal items without relying on the recurrence. It takes exponential time, so it is limited to tiny inputs on purpose. Try changing the loop direction, and watch the single-item case fail. Then restore it, and add a case where the best choice is two lighter items instead of one heavy item. Before you claim the solution is correct, explain the meaning of the state, the recurrence, the initial values and the order of traversal.

Passing examples alone misses whole classes of errors. One shortest-path sample may never produce a stale heap entry. One knapsack sample may not expose an item used twice by accident. Keep the input contract in `advanced_algorithms.py` in mind. Graph weights are finite and nonnegative, item weights are positive integers, and capacity is a nonnegative integer. These checks give you feedback. They are not a proof of correctness, and they do not validate untrusted input.
