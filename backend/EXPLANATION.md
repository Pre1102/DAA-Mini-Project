# Algorithm Explanation: Bellman-Ford for K-Stops

## 1. How Bellman-Ford is used here
The Bellman-Ford algorithm is a dynamic programming approach to find the shortest paths in a graph. In this project:
- **Graph Nodes**: Cities
- **Edges**: Directed flights between cities with a weight (price).
- **Goal**: Find the minimum cost from point A to point B using at most $K$ stops.

## 2. Why it is suitable for the K-stop constraint
Standard shortest path algorithms like Dijkstra's don't naturally account for path length (number of edges). Dijkstra's might find a very cheap path that takes 10 stops, when the user only wants at most 2.

**Bellman-Ford iterations provide a perfect solution:**
- Iteration 1 finds the best path with 1 edge (0 stops).
- Iteration 2 finds the best path with up to 2 edges (1 stop).
- Iteration $K+1$ finds the best path with up to $K+1$ edges ($K$ stops).

By simply running the algorithm for exactly $K+1$ iterations and keeping track of the state at each level, we find the absolute minimum cost that satisfies the constraint.

## 3. Complexity Analysis
- **Time Complexity**: $O(K \cdot E)$
  - We run $K+1$ iterations (where $K$ is the max stops).
  - In each iteration, we relax all $E$ edges.
  - Compared to standard Bellman-Ford $O(V \cdot E)$, our version is faster when $K < V$.
- **Space Complexity**: $O(K \cdot V)$
  - We store a 2D array of size $(K+2) \times V$ to keep track of the minimum cost and parent pointers for each possible path length. This allows for accurate path reconstruction within the constraint.
