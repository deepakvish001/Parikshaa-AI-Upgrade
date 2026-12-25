#include <bits/stdc++.h>
using namespace std;

int findRoot(vector<int>& parent, int x) {
    while (parent[x] != x) x = parent[x] = parent[parent[x]];
    return x;
}

// each vendor is {f, u, v}. Return the largest total fee.
long long bestFees(int n, vector<array<int, 3>> vendors) {
    sort(vendors.rbegin(), vendors.rend());
    vector<int> parent(n + 1);
    iota(parent.begin(), parent.end(), 0);
    vector<char> cycle(n + 1, 0);
    long long total = 0;
    for (auto& [f, u, v] : vendors) {
        int a = findRoot(parent, u), b = findRoot(parent, v);
        if (a == b) {
            if (!cycle[a]) {  // viz: same
                cycle[a] = 1;
                total += f;
            }
        } else if (!(cycle[a] && cycle[b])) {  // viz: join
            parent[a] = b;
            cycle[b] |= cycle[a];
            total += f;
        }
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<array<int, 3>> vendors(m);
    for (auto& [f, u, v] : vendors) cin >> u >> v >> f;
    cout << bestFees(n, vendors) << '\n';
    return 0;
}
