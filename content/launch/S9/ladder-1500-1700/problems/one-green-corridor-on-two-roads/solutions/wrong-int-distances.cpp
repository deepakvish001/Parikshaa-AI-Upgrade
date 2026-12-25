#include <bits/stdc++.h>
using namespace std;

vector<long long> search(const vector<vector<pair<int, int>>>& adj, int start) {
    vector<long long> dist(adj.size(), 1000000000000000000LL);
    priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<pair<long long, int>>> heap;
    dist[start] = 0;
    heap.push({0, start});
    while (!heap.empty()) {
        auto [d, x] = heap.top();
        heap.pop();
        if (d > dist[x]) continue;
        for (auto [w, y] : adj[x]) {
            if (d + w < dist[y]) {
                dist[y] = d + w;
                heap.push({d + w, y});
            }
        }
    }
    return dist;
}
// roads[j] is {u, v, w}. Return the smallest time from 1 to n, or -1.
long long fastestRun(int n, const vector<array<int, 3>>& roads) {
    vector<vector<pair<int, int>>> adj(n + 1);
    for (auto& [u, v, w] : roads) {
        adj[u].push_back({w, v});
        adj[v].push_back({w, u});
    }
    vector<long long> head = search(adj, 1);
    vector<long long> tail = search(adj, n);
    const long long FAR = 1000000000000000000LL;
    long long best = head[n];
    for (int x = 1; x <= n; x++) {
        vector<pair<int, int>> roadsHere = adj[x];
        sort(roadsHere.begin(), roadsHere.end());
        long long inMin = FAR, outMin = FAR;
        for (auto [w, y] : roadsHere) {
            inMin = min(inMin, head[y]);
            outMin = min(outMin, tail[y]);
            long long total = w + min(inMin + tail[y], head[y] + outMin);  // viz: pair
            best = min(best, total);
        }
    }
    return best < FAR ? (long long)(int)best : -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<array<int, 3>> roads(m);
    for (auto& r : roads) cin >> r[0] >> r[1] >> r[2];
    cout << fastestRun(n, roads) << '\n';
    return 0;
}
