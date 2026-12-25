#include <bits/stdc++.h>
using namespace std;

long long leastFloor(const vector<int>& parent, const vector<int>& s) {
    int n = s.size() - 1;
    vector<vector<int>> kids(n + 1);
    vector<long long> peak(n + 1, 0);
    for (int v = n; v >= 1; v--) {
        sort(kids[v].begin(), kids[v].end(), [&](int a, int b) { return peak[a] - s[a] > peak[b] - s[b]; });
        int held = 0;
        long long high = 0;
        for (int c : kids[v]) {
            high = max(high, peak[c] + held);
            held += s[c];
        }
        peak[v] = max(high, 0LL + held + s[v]);  // viz: part
        if (v > 1) kids[parent[v]].push_back(v);
    }
    return peak[1];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> s(n + 1, 0), parent(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> s[i];
    for (int i = 2; i <= n; i++) cin >> parent[i];
    cout << leastFloor(parent, s) << '\n';
    return 0;
}
