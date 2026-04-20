/**
 * Bellman-Ford algorithm to find the cheapest flight path within K stops.
 * @param {number} n - Number of cities
 * @param {Array} edges - Array of flights [src, dst, cost]
 * @param {number} src - Source city ID
 * @param {number} dst - Destination city ID
 * @param {number} K - Maximum number of stops (at most K+1 edges)
 * @returns {Object} - { cost, path }
 */
function findCheapestPrice(n, edges, src, dst, K) {
    // dp[k][i] is the min cost to reach city i using exactly k edges
    // We use K+2 because K stops means K+1 edges max.
    const dp = Array.from({ length: K + 2 }, () => Array(n).fill(Infinity));
    const parent = Array.from({ length: K + 2 }, () => Array(n).fill(-1));

    dp[0][src] = 0;

    for (let k = 1; k <= K + 1; k++) {
        // Carry over the minimums from previous levels to allow "at most" K stops
        // BUT for simpler path reconstruction, it's better to strictly track edges.
        // Actually, let's keep it simple:
        for (let i = 0; i < n; i++) dp[k][i] = dp[k - 1][i];

        for (const [u, v, cost] of edges) {
            if (dp[k - 1][u] !== Infinity && dp[k - 1][u] + cost < dp[k][v]) {
                dp[k][v] = dp[k - 1][u] + cost;
                parent[k][v] = u;
            }
        }
    }

    const minCost = dp[K + 1][dst];
    if (minCost === Infinity) return { cost: -1, path: [] };

    // Path Reconstruction
    // Since we copied dp[k-1] to dp[k], we need to find which level first reached the minCost
    // Or just backtrack from the last level since it has the "at most" result.
    let path = [];
    let curr = dst;
    let k = K + 1;

    // Backtrack carefully
    while (curr !== -1) {
        path.push(curr);
        // Find which level and parent led to this
        let prev = parent[k][curr];
        
        // If the cost didn't change from k-1, it means we don't need the k-th edge
        while (k > 0 && dp[k][curr] === dp[k-1][curr]) {
            k--;
        }
        
        if (k === 0) break;
        
        curr = parent[k][curr];
        k--;
    }

    return { cost: minCost, path: path.reverse() };
}

module.exports = { findCheapestPrice };
