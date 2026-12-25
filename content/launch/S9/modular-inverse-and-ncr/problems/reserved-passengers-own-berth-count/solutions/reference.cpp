#include <bits/stdc++.h>
using namespace std;

int countSeatings(int n, int b, int m, int k) {
    const long long mod = 1000000007;
    vector<long long> fact(b + 1, 1), inv(b + 1, 1);
    for (int i = 1; i <= b; i++) fact[i] = fact[i - 1] * i % mod;
    long long base = fact[b], e = mod - 2, r = 1;
    while (e > 0) {
        if (e & 1) r = r * base % mod;
        base = base * base % mod;
        e >>= 1;
    }
    inv[b] = r;
    for (int i = b; i > 0; i--) inv[i - 1] = inv[i] * i % mod;
    int rest = m - k;
    long long total = 0;
    for (int i = 0; i <= rest; i++) {
        long long ways = fact[rest] * inv[i] % mod * inv[rest - i] % mod;
        long long term = ways * fact[b - k - i] % mod;
        total = (total + (i % 2 ? mod - term : term)) % mod;  // viz: term
    }
    long long choose = fact[m] * inv[k] % mod * inv[rest] % mod;
    return choose * total % mod * inv[b - n] % mod;
}

int main() {
    int n, b, m, k;
    cin >> n >> b >> m >> k;
    cout << countSeatings(n, b, m, k) << '\n';
    return 0;
}
