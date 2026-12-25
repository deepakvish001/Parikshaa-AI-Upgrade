#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007;
static long long power(long long b, long long e) {
    long long r = 1;
    for (; e > 0; e >>= 1, b = b * b % MOD)
        if (e & 1) r = r * b % MOD;
    return r;
}

int countPlans(int n, int k, int s) {
    vector<long long> fact(n + 1, 1), inv(n + 1, 1);
    for (int i = 1; i <= n; i++) fact[i] = fact[i - 1] * i % MOD;
    inv[n] = power(fact[n], MOD - 2);
    for (int i = n; i > 0; i--) inv[i - 1] = inv[i] * i % MOD;
    auto choose = [&](int a, int b) -> long long {
        if (b > a) return 0;
        return fact[a] * inv[b] % MOD * inv[a - b] % MOD;
    };
    long long total = 0;
    for (int a = 0; a < k; a++) {
        long long left = choose(s - 1, 2 * a + 1);
        long long right = choose(n - s, 2 * (k - 1 - a) + 1);
        total = (total + (unsigned)(left * right)) % MOD;  // viz: split
    }
    return (int)total;
}

int main() {
    int n, k, s;
    cin >> n >> k >> s;
    cout << countPlans(n, k, s) << '\n';
    return 0;
}
