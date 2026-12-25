#include <bits/stdc++.h>
using namespace std;

// a[0] is shelf 1. Return {shelf, count}, or {-1, -1}.
pair<int, int> winningShift(int d, const vector<int>& a) {
    int n = a.size(), total = 0;
    for (int i = d; i < n; i++)
        if ((i / d) % 2 == 1) total ^= a[i];  // viz: odd
    if (total == 0) return {-1, -1};
    for (int i = d; i < n; i++) {
        long long count;
        if ((i / d) % 2 == 1) count = (long long) a[i] - (a[i] ^ total);
        else count = (long long) (a[i - d] ^ total) - a[i - d];
        if (count > 0 && count <= a[i]) return {i + 1, (int) count};  // viz: test
    }
    return {-1, -1};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, d;
    cin >> n >> d;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    auto [shelf, count] = winningShift(d, a);
    if (shelf < 0) cout << -1 << '\n';
    else cout << shelf << ' ' << count << '\n';
    return 0;
}
