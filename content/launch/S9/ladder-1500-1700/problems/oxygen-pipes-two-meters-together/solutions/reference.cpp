#include <bits/stdc++.h>
using namespace std;

int stuckGroups(const vector<long long>& a, const vector<long long>& b, const vector<pair<int, int>>& pipes) {
    int n = a.size();
    vector<vector<int>> near(n);
    for (auto& p : pipes) {
        near[p.first - 1].push_back(p.second - 1);
        near[p.second - 1].push_back(p.first - 1);
    }
    vector<int> colour(n, 0);
    int stuck = 0;
    for (int start = 0; start < n; start++) {
        if (colour[start]) continue;
        colour[start] = 1;
        vector<int> stack = {start};
        long long same = 0, total = 0;
        bool odd = false;
        while (!stack.empty()) {
            int u = stack.back();
            stack.pop_back();
            same += colour[u] * (b[u] - a[u]);  // viz: ward
            total += b[u] - a[u];
            for (int v : near[u]) {
                if (colour[v] == 0) {
                    colour[v] = -colour[u];
                    stack.push_back(v);
                } else if (colour[v] == colour[u]) {
                    odd = true;
                }
            }
        }
        if (odd ? total % 2 != 0 : same != 0) stuck++;
    }
    return stuck;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<long long> a(n), b(n);
    for (auto& x : a) cin >> x;
    for (auto& x : b) cin >> x;
    vector<pair<int, int>> pipes(m);
    for (auto& p : pipes) cin >> p.first >> p.second;
    cout << stuckGroups(a, b, pipes) << '\n';
    return 0;
}
