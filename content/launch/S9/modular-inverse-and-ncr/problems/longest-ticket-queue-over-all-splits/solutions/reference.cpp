#include <bits/stdc++.h>
using namespace std;

int totalLongest(int n, int S) {
    const long long mod = 1000000007;
    int size = n + S;
    vector<long long> fact(size + 1, 1), inv(size + 1, 1);
    for (int i = 1; i <= size; i++) fact[i] = fact[i - 1] * i % mod;
    long long base = fact[size], e = mod - 2, p = 1;
    while (e > 0) {
        if (e & 1) p = p * base % mod;
        base = base * base % mod;
        e >>= 1;
    }
    inv[size] = p;
    for (int i = size; i > 0; i--) inv[i - 1] = inv[i] * i % mod;
    vector<long long> rest(S + 1, 0);
    for (int r = 0; r <= S; r++) rest[r] = fact[r + n - 1] * inv[r] % mod * inv[n - 1] % mod;
    long long total = 0;
    for (int j = 1; j <= min(n, S); j++) {
        long long ways = fact[n] * inv[j] % mod * inv[n - j] % mod;
        long long inside = 0;
        for (int r = S - j; r >= 0; r -= j) inside = (inside + rest[r]) % mod;
        total = (total + (j % 2 ? ways : mod - ways) * inside) % mod;  // viz: counters
    }
    return total;
}

int main() {
    int n, S;
    cin >> n >> S;
    cout << totalLongest(n, S) << '\n';
    return 0;
}
