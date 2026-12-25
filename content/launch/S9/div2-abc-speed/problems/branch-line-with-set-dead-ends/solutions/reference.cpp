#include <bits/stdc++.h>
using namespace std;

// Fill edges with n - 1 pairs and return true, or return false.
bool buildLine(int n, int D, int L, vector<pair<int, int>>& edges) {
    int extra = n - D - 1, branches = L - 2, half = D / 2;
    if (branches > extra || (long long)branches * half < extra) return false;
    for (int v = 1; v <= D; v++) edges.push_back({v, v + 1});  // viz: line
    int node = D + 1;
    for (int i = 0; i < branches; i++) {
        int length = extra / branches + (i < extra % branches ? 1 : 0);
        int at = half + 1;
        for (int j = 0; j < length; j++) {
            node++;
            edges.push_back({at, node});  // viz: branch
            at = node;
        }
    }
    return true;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, D, L;
    cin >> n >> D >> L;
    vector<pair<int, int>> edges;
    if (buildLine(n, D, L, edges)) {
        for (auto& e : edges) cout << e.first << ' ' << e.second << '\n';
    } else {
        cout << -1 << '\n';
    }
    return 0;
}
