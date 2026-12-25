#include <bits/stdc++.h>
using namespace std;

int findRoot(vector<int>& parent, int u) {
    while (parent[u] != u) u = parent[u] = parent[parent[u]];
    return u;
}
// Athlete i has w[i] points and accepts prize a[i] or b[i] (1..m). Return the best total.
long long bestPoints(int n, int m, const vector<int>& w, const vector<int>& a, const vector<int>& b) {
    vector<int> order(n), parent(m + 1), full(m + 1, 0);
    for (int i = 0; i < n; i++) order[i] = i;
    for (int u = 0; u <= m; u++) parent[u] = u;
    sort(order.begin(), order.end(), [&](int p, int q) { return w[p] > w[q]; });
    long long total = 0;
    for (int i : order) {
        int u = findRoot(parent, a[i]);
        int v = findRoot(parent, b[i]);
        if (u == v && !full[u]) {
            full[u] = 1;
            total += w[i];  // viz: loop
        } else if (u != v && !(full[u] && full[v])) {
            parent[u] = v;
            full[v] = full[u] || full[v];
            total += w[i];  // viz: join
        }
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> w(n), a(n), b(n);
    for (int i = 0; i < n; i++) cin >> w[i] >> a[i] >> b[i];
    cout << bestPoints(n, m, w, a, b) << '\n';
    return 0;
}
