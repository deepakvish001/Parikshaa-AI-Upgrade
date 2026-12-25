#include <bits/stdc++.h>
using namespace std;

// edges holds pairs {u, v} with coolies counted from 1. Return the n gangs, each from 1 to k.
vector<int> makeGangs(int n, int k, const vector<pair<int, int>>& edges) {
    vector<vector<int>> friends(n);
    for (auto [u, v] : edges) {
        friends[u - 1].push_back(v - 1);
        friends[v - 1].push_back(u - 1);
    }
    vector<int> gang(n, 0), same(n), todo(n);
    for (int i = 0; i < n; i++) {
        same[i] = friends[i].size();
        todo[i] = i;
    }
    vector<int> tally;
    while (!todo.empty()) {
        int v = todo.back();
        todo.pop_back();
        int d = friends[v].size();
        if (same[v] <= d / k) continue;  // viz: check
        tally.assign(min(k, d + 1), 0);
        for (int u : friends[v])
            if (gang[u] < (int)tally.size()) tally[gang[u]]++;
        int old = gang[v];
        int now = min_element(tally.begin(), tally.end()) - tally.begin();
        gang[v] = now;
        same[v] = tally[now];
        for (int u : friends[v]) {
            if (gang[u] == old) same[u]--;
            else if (gang[u] == now) {
                same[u]++;
                if (same[u] > (int)friends[u].size() / k) todo.push_back(u);
            }
        }
    }
    for (int& g : gang) g++;
    return gang;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, k;
    cin >> n >> m >> k;
    vector<pair<int, int>> edges(m);
    for (auto& [u, v] : edges) cin >> u >> v;
    vector<int> gang = makeGangs(n, k, edges);
    for (int i = 0; i < n; i++) cout << gang[i] << (i + 1 < n ? ' ' : '\n');
    return 0;
}
