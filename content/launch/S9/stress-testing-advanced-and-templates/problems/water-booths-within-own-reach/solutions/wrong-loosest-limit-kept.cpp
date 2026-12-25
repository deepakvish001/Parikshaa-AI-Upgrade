#include <bits/stdc++.h>
using namespace std;

// d[i] belongs to station i + 1; built lists stations with a booth. Return the fewest new booths.
int fewestBooths(int n, const vector<int>& d, const vector<int>& built, const vector<pair<int, int>>& edges) {
    const int far = 1000000000;
    vector<vector<int>> near(n + 1);
    for (auto& [u, v] : edges) {
        near[u].push_back(v);
        near[v].push_back(u);
    }
    vector<int> parent(n + 1, 0), order = {1};
    for (size_t i = 0; i < order.size(); i++) {
        int x = order[i];
        for (int y : near[x])
            if (y != parent[x]) {
                parent[y] = x;
                order.push_back(y);
            }
    }
    vector<int> need(n + 1, 0), have(n + 1, far);
    for (int i = 1; i <= n; i++) need[i] = d[i - 1];
    for (int b : built) have[b] = 0;
    int booths = 0;
    for (int i = n - 1; i >= 0; i--) {
        int v = order[i];
        if (have[v] <= need[v]) {
            need[v] = far;
        } else if (need[v] == 0) {  // viz: build
            booths++;
            have[v] = 0;
            need[v] = far;
        }
        int p = parent[v];
        if (p) {
            need[p] = max(need[p] > n ? -1 : need[p], need[v] > n ? -1 : need[v] - 1);  // viz: up
            if (need[p] < 0) need[p] = far;
            have[p] = min(have[p], have[v] + 1);
        }
    }
    if (need[1] <= n) booths++;
    return booths;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, e;
    cin >> n >> e;
    vector<int> d(n), built(e);
    for (int& x : d) cin >> x;
    for (int& x : built) cin >> x;
    vector<pair<int, int>> edges(n - 1);
    for (auto& [u, v] : edges) cin >> u >> v;
    cout << fewestBooths(n, d, built, edges) << '\n';
    return 0;
}
