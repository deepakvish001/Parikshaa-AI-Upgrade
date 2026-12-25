#include <bits/stdc++.h>
using namespace std;

// tracks[i] = {u, v, w} with yards from 1. Return the smallest loaded kilometres.
long long loadedKm(int n, int k, const vector<int>& extra, const vector<array<int, 3>>& tracks) {
    vector<vector<pair<int, int>>> near(n + 1);
    for (auto [u, v, w] : tracks) {
        near[u].push_back({v, w});
        near[v].push_back({u, w});
    }
    vector<int> up(n + 1, 0), cost(n + 1, 0), order = {1};
    for (size_t i = 0; i < order.size(); i++) {
        int x = order[i];
        for (auto [y, w] : near[x]) {
            if (y != up[x]) {
                up[y] = x;
                cost[y] = w;
                order.push_back(y);
            }
        }
    }
    vector<long long> side(n + 1, 0);
    for (int i = 0; i < n; i++) side[i + 1] = extra[i];
    long long total = 0;
    for (int i = n - 1; i > 0; i--) {
        int x = order[i];
        long long trips = (llabs(side[x]) + k - 1) / k;
        total += trips * cost[x];  // viz: track
        side[up[x]] += side[x];
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> extra(n);
    for (int& x : extra) cin >> x;
    vector<array<int, 3>> tracks(n - 1);
    for (auto& t : tracks) cin >> t[0] >> t[1] >> t[2];
    cout << loadedKm(n, k, extra, tracks) << '\n';
    return 0;
}
