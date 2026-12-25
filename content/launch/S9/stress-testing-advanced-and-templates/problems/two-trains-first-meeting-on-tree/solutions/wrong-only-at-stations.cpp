#include <bits/stdc++.h>
using namespace std;

static vector<int> par, dep, head_;

int lowest(int u, int v) {
    while (head_[u] != head_[v]) {
        if (dep[head_[u]] < dep[head_[v]]) swap(u, v);
        u = par[head_[u]];
    }
    return dep[u] < dep[v] ? u : v;
}

int apart(int u, int v) { return dep[u] + dep[v] - 2 * dep[lowest(u, v)]; }

int projection(int a, int b, int c) {
    int best = lowest(a, b);
    for (int x : {lowest(a, c), lowest(b, c)})
        if (dep[x] > dep[best]) best = x;
    return best;
}

// each query is {a, b, c, d}. Return twice the first meeting minute, or -1, for each.
vector<int> meetings(int n, const vector<pair<int, int>>& edges, const vector<array<int, 4>>& queries) {
    vector<vector<int>> near(n + 1);
    for (auto& [u, v] : edges) {
        near[u].push_back(v);
        near[v].push_back(u);
    }
    par.assign(n + 1, 0);
    dep.assign(n + 1, 0);
    head_.assign(n + 1, 1);
    vector<int> order = {1}, weight(n + 1, 1), heavy(n + 1, 0);
    for (size_t i = 0; i < order.size(); i++) {
        int x = order[i];
        for (int y : near[x])
            if (y != par[x]) {
                par[y] = x;
                dep[y] = dep[x] + 1;
                order.push_back(y);
            }
    }
    for (int i = n - 1; i > 0; i--) {
        int x = order[i], p = par[x];
        weight[p] += weight[x];
        if (!heavy[p] || weight[x] > weight[heavy[p]]) heavy[p] = x;
    }
    for (int i = 1; i < n; i++) {
        int x = order[i];
        head_[x] = heavy[par[x]] == x ? head_[par[x]] : x;
    }
    vector<int> answers;
    for (auto& [a, b, c, d] : queries) {
        int x = projection(a, b, c), y = projection(a, b, d);
        int answer = -1;
        if (apart(c, x) + apart(x, d) == apart(c, d)) {
            int p = apart(a, x), q = apart(c, x), r = apart(a, y);
            if (p <= r) {  // viz: way
                if (p == q) answer = 2 * p;
            } else if (p - q >= 0 && p - q <= 2 * (p - r)) {
                if ((p + q) % 2 == 0) answer = p + q;
            }
        }
        answers.push_back(answer);  // viz: save
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<pair<int, int>> edges(n - 1);
    for (auto& [u, v] : edges) cin >> u >> v;
    vector<array<int, 4>> queries(q);
    for (auto& one : queries) cin >> one[0] >> one[1] >> one[2] >> one[3];
    for (int v : meetings(n, edges, queries)) cout << v << '\n';
    return 0;
}
