#include <bits/stdc++.h>
using namespace std;

int findRoot(vector<int>& parent, int v) {
    while (parent[v] != v) v = parent[v] = parent[parent[v]];
    return v;
}

// Parcel j goes to courier a[j] or b[j] (0-based arrays). Return the most bonuses.
int happyCouriers(int n, int m, const vector<int>& a, const vector<int>& b) {
    vector<int> parent(n + 1);
    for (int v = 0; v <= n; v++) parent[v] = v;
    for (int j = 0; j < m; j++) {
        int x = findRoot(parent, a[j]), y = findRoot(parent, b[j]);
        parent[x] = y;  // viz: join
    }
    vector<int> odd(n + 1, 0);
    for (int j = 0; j < m; j++) {
        int root = findRoot(parent, a[j]);
        odd[root] ^= 1;  // viz: count
    }
    int happy = n;
    for (int v = 1; v <= n; v++) happy -= odd[v];
    return happy;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> a(m), b(m);
    for (int j = 0; j < m; j++) cin >> a[j] >> b[j];
    cout << happyCouriers(n, m, a, b) << '\n';
    return 0;
}
