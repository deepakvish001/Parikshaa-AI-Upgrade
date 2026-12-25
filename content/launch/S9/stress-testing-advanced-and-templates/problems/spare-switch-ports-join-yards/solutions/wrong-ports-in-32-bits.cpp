#include <bits/stdc++.h>
using namespace std;

int findRoot(vector<int>& parent, int x) {
    while (parent[x] != x) x = parent[x] = parent[parent[x]];
    return x;
}

// q[i] is the spare ports of junction i + 1. Return the fewest groups.
int fewestGroups(int n, const vector<long long>& q, const vector<pair<int, int>>& tracks) {
    vector<int> parent(n + 1);
    iota(parent.begin(), parent.end(), 0);
    for (auto& [u, v] : tracks) {
        int a = findRoot(parent, u), b = findRoot(parent, v);
        if (a != b) parent[a] = b;
    }
    vector<long long> ports(n + 1, 0);
    for (int i = 1; i <= n; i++) ports[findRoot(parent, i)] += q[i - 1];
    int groups = 0;
    int useful = 0;
    int total = 0;
    for (int i = 1; i <= n; i++) {
        if (findRoot(parent, i) != i) continue;
        groups++;
        if (ports[i] > 0) {  // viz: group
            useful++;
            total += ports[i];
        }
    }
    long long merges = max(0LL, min((long long)useful - 1, (long long)total / 2));
    return groups - (int)merges;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<long long> q(n);
    for (auto& x : q) cin >> x;
    vector<pair<int, int>> tracks(m);
    for (auto& [u, v] : tracks) cin >> u >> v;
    cout << fewestGroups(n, q, tracks) << '\n';
    return 0;
}
