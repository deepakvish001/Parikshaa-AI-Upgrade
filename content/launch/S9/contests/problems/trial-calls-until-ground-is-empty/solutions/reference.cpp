#include <bits/stdc++.h>
using namespace std;

// x, y: sprint and jump points. Return the expected number of calls modulo 998244353.
int expectedCalls(int n, const vector<int>& x, const vector<int>& y) {
    const long long MOD = 998244353;
    const int TOP = 1000000;
    vector<long long> inv(n + 1, 1);
    for (int i = 2; i <= n; i++) inv[i] = (MOD - (MOD / i) * inv[MOD % i] % MOD) % MOD;
    vector<int> tree(TOP + 1, 0), order(n);
    iota(order.begin(), order.end(), 0);
    sort(order.begin(), order.end(), [&](int a, int b) { return x[a] > x[b]; });
    long long total = 0;
    for (int start = 0, end = 0; start < n; start = end) {
        for (; end < n && x[order[end]] == x[order[start]]; end++)
            for (int at = TOP + 1 - y[order[end]]; at <= TOP; at += at & -at) tree[at]++;
        for (int j = start; j < end; j++) {
            int d = 0;
            for (int at = TOP + 1 - y[order[j]]; at > 0; at &= at - 1) d += tree[at];
            total += inv[d];  // viz: chance
        }
    }
    return total % MOD;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> x(n), y(n);
    for (int i = 0; i < n; i++) cin >> x[i] >> y[i];
    cout << expectedCalls(n, x, y) << '\n';
    return 0;
}
