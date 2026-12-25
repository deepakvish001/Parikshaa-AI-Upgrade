#include <bits/stdc++.h>
using namespace std;

static const long long MOD = 1000000007LL;

long long power(long long base, long long e) {
    long long out = 1;
    while (e > 0) {
        if (e & 1) out = out * base % MOD;
        base = base * base % MOD;
        e >>= 1;
    }
    return out;
}

// Return for every question the probability that the app users are in [lo[k], hi[k]], mod 1000000007.
vector<long long> chances(int n, int a, int b, const vector<int>& lo, const vector<int>& hi) {
    long long x = a * power(b, MOD - 2) % MOD;
    long long y = (1 - x + MOD) % MOD;
    vector<long long> fact(n + 1, 1), inv(n + 1, 1), xs(n + 1, 1), ys(n + 1, 1), before(n + 2, 0);
    for (int i = 1; i <= n; i++) fact[i] = fact[i - 1] * i % MOD;
    inv[n] = power(fact[n], MOD - 2);
    for (int i = n; i > 0; i--) inv[i - 1] = inv[i] * i % MOD;
    for (int i = 1; i <= n; i++) {
        xs[i] = xs[i - 1] * x % MOD;
        ys[i] = ys[i - 1] * y % MOD;
    }
    for (int i = 0; i <= n; i++) {
        static long long term = 0;
        if (i == 0) term = ys[n];
        else term = term * (n - i + 1) % MOD * power(i, MOD - 2) % MOD * x % MOD * power(y, MOD - 2) % MOD;
        before[i + 1] = (before[i] + term) % MOD;  // viz: term
    }
    vector<long long> answers;
    for (size_t k = 0; k < lo.size(); k++) answers.push_back((before[hi[k] + 1] - before[lo[k]] + MOD) % MOD);
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, a, b, q;
    cin >> n >> a >> b >> q;
    vector<int> lo(q), hi(q);
    for (int k = 0; k < q; k++) cin >> lo[k] >> hi[k];
    for (long long v : chances(n, a, b, lo, hi)) cout << v << '\n';
    return 0;
}
