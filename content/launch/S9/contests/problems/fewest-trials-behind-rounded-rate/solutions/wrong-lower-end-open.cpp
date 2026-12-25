#include <bits/stdc++.h>
using namespace std;

pair<long long, long long> simplest(long long a, long long b, long long c, long long d, bool lowIn, bool highIn) {
    long long t = a / b + (lowIn && a % b == 0 ? 0 : 1);
    if (t * d < c || (highIn && t * d == c)) return {t, 1};
    long long whole = t - 1;
    auto [x, y] = simplest(d, c - whole * d, b, a - whole * b, highIn, lowIn);  // viz: turn
    return {whole * x + y, x};
}
// Return {n, m}.
pair<long long, long long> fewestTrials(int k, long long p) {
    if (p == 0) return {1, 0};
    long long whole = 2;
    for (int i = 0; i < k; i++) whole *= 10;
    auto [m, n] = simplest(2 * p - 1, whole, 2 * p + 1, whole, false, false);
    return {n, m};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    while (q--) {
        int k;
        long long p;
        cin >> k >> p;
        auto [n, m] = fewestTrials(k, p);
        cout << n << ' ' << m << '\n';
    }
    return 0;
}
