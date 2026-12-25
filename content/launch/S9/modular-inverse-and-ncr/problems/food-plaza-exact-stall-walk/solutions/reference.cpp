#include <bits/stdc++.h>
using namespace std;

int countWalks(int A, int B, int x1, int y1, int x2, int y2, int t) {
    const long long mod = 1000000007;
    int size = A + B;
    vector<long long> fact(size + 1, 1), inv(size + 1, 1);
    for (int i = 1; i <= size; i++) fact[i] = fact[i - 1] * i % mod;
    long long base = fact[size], e = mod - 2, r = 1;
    while (e > 0) {
        if (e & 1) r = r * base % mod;
        base = base * base % mod;
        e >>= 1;
    }
    inv[size] = r;
    for (int i = size; i > 0; i--) inv[i - 1] = inv[i] * i % mod;
    auto ways = [&](int dx, int dy) -> long long {
        return fact[dx + dy] * inv[dx] % mod * inv[dy] % mod;
    };
    long long total = 0, met = 0;
    int left = y2 - y1 + 1, below = x2 - x1 + 1;
    for (int k = 0; k < left + below; k++) {
        int ex = k < left ? x1 : x1 + (k - left);
        int ey = k < left ? y1 + k : y1;
        long long before = k < left ? ways(x1 - 1, ey) : ways(ex, y1 - 1);
        if (t == 0) {
            met = (met + before * ways(A - ex, B - ey)) % mod;
            continue;
        }
        long long found = 0;
        int u = ex + t - 1 - (y2 - ey);
        if (ex <= u && u <= x2) found += ways(u - ex, y2 - ey) * ways(A - u, B - y2 - 1) % mod;
        int v = ey + t - 1 - (x2 - ex);
        if (ey <= v && v <= y2) found += ways(x2 - ex, v - ey) * ways(A - x2 - 1, B - v) % mod;
        total = (total + before * (found % mod)) % mod;  // viz: entry
    }
    if (t == 0) return (ways(A, B) - met + mod) % mod;
    return total;
}

int main() {
    int A, B, x1, y1, x2, y2, t;
    cin >> A >> B >> x1 >> y1 >> x2 >> y2 >> t;
    cout << countWalks(A, B, x1, y1, x2, y2, t) << '\n';
    return 0;
}
