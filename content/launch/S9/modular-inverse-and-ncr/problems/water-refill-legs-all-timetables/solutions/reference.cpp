#include <bits/stdc++.h>
using namespace std;

int totalRefills(int n, int k, int L, const vector<int>& x) {
    if (k < 2) return 0;
    const long long mod = 1000000007;
    vector<long long> fact(n + 1, 1), inv(n + 1, 1);
    for (int i = 1; i <= n; i++) fact[i] = fact[i - 1] * i % mod;
    long long base = fact[n], e = mod - 2, r = 1;
    while (e > 0) {
        if (e & 1) r = r * base % mod;
        base = base * base % mod;
        e >>= 1;
    }
    inv[n] = r;
    for (int i = n; i > 0; i--) inv[i - 1] = inv[i] * i % mod;
    auto choose = [&](int a, int b) -> long long {
        if (b > a) return 0;
        return fact[a] * inv[b] % mod * inv[a - b] % mod;
    };
    long long total = 0;
    int far = 0;
    for (int j = 0; j < n; j++) {
        while (x[j] - x[far] > L) far++;
        long long add = choose(n - 1 - j + far, k - 1) - choose(n - 1 - j, k - 1);
        total = (total + add + mod) % mod;  // viz: station
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k, L;
    cin >> n >> k >> L;
    vector<int> x(n);
    for (int& v : x) cin >> v;
    cout << totalRefills(n, k, L, x) << '\n';
    return 0;
}
