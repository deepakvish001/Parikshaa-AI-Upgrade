#include <bits/stdc++.h>
using namespace std;

// roads[j] is {u, v, w}; bank holds k crossings. Return the k nearest-partner times.
vector<long long> nearestPartner(int n, const vector<array<int, 3>>& roads, const vector<int>& bank) {
    vector<vector<pair<int, int>>> adj(n + 1);
    for (auto& [u, v, w] : roads) {
        adj[u].push_back({v, w});
        adj[v].push_back({u, w});
    }
    vector<long long> dist(n + 1, LLONG_MAX / 4);
    vector<int> owner(n + 1, -1);
    priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<pair<long long, int>>> heap;
    for (int i = 0; i < (int)bank.size(); i++) {
        dist[bank[i]] = 0;
        owner[bank[i]] = i;
        heap.push({0, bank[i]});
    }
    while (!heap.empty()) {
        auto [d, x] = heap.top();
        heap.pop();
        if (d > dist[x]) continue;
        for (auto [y, w] : adj[x]) {
            if (d + w < dist[y]) {
                dist[y] = d + w;
                owner[y] = owner[x];
                heap.push({d + w, y});
            }
        }
    }
    vector<long long> best(bank.size(), -1);
    for (auto& [u, v, w] : roads) {
        int a = owner[u], b = owner[v];
        if (a != b && (dist[u] == 0 || dist[v] == 0)) {  // viz: road
            long long total = dist[u] + w + dist[v];
            for (int side : {a, b})
                if (best[side] < 0 || total < best[side]) best[side] = total;
        }
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, k;
    cin >> n >> m >> k;
    vector<array<int, 3>> roads(m);
    for (auto& r : roads) cin >> r[0] >> r[1] >> r[2];
    vector<int> bank(k);
    for (auto& b : bank) cin >> b;
    vector<long long> best = nearestPartner(n, roads, bank);
    for (int i = 0; i < k; i++) cout << best[i] << (i + 1 < k ? " " : "\n");
    return 0;
}
