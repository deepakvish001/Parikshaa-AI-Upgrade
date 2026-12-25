#include <bits/stdc++.h>
using namespace std;

int countQueues(int a, int b, int s, int c) {
    if (s + a - b < 0 || s + a - b > c) return 0;
    const long long mod = 1000000007;
    int n = a + b;
    vector<long long> fact(n + 1, 1), inv(n + 1, 1);
    for (int i = 1; i <= n; i++) fact[i] = fact[i - 1] * i % mod;
    long long base = fact[n], e = mod - 2, p = 1;
    while (e > 0) {
        if (e & 1) p = p * base % mod;
        base = base * base % mod;
        e >>= 1;
    }
    inv[n] = p;
    for (int i = n; i > 0; i--) inv[i - 1] = inv[i] * i % mod;
    int step = c + 2;
    long long total = 0;
    for (int side = 0; side < 2; side++) {
        int first = side == 0 ? a : b - s - 1;
        for (int r = ((first % step) + step) % step; r <= n; r += step) {
            long long term = fact[n] * inv[r] % mod * inv[n - r] % mod;
            total = (total + (side == 0 ? term : mod - term)) % mod;  // viz: image
        }
    }
    return total;
}

int main() {
    int a, b, s, c;
    cin >> a >> b >> s >> c;
    cout << countQueues(a, b, s, c) << '\n';
    return 0;
}
