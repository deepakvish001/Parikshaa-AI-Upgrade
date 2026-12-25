#include <bits/stdc++.h>
using namespace std;

static const long long MOD = 1000000007LL;
const int TOP = 200005;
long long fact[TOP], inv[TOP];

long long choose(long long x, long long y) {
    if (x < 0 || y > x || x >= TOP) return 0;
    return fact[x] * inv[y] % MOD * inv[x - y] % MOD;
}

// One plan per index. Return the list of counts modulo 1000000007.
vector<long long> layouts(const vector<int>& l, const vector<int>& r, const vector<int>& k, const vector<int>& d) {
    fact[0] = 1;
    for (int i = 1; i < TOP; i++) fact[i] = fact[i - 1] * i % MOD;
    long long base = fact[TOP - 1], e = MOD - 2, out = 1;
    while (e > 0) {
        if (e & 1) out = out * base % MOD;
        base = base * base % MOD;
        e >>= 1;
    }
    inv[TOP - 1] = out;
    for (int i = TOP - 1; i > 0; i--) inv[i - 1] = inv[i] * i % MOD;
    vector<long long> answers;
    for (size_t j = 0; j < l.size(); j++) {
        int shift = (int)((unsigned)(k[j] - 1) * (unsigned)d[j]);
        long long low = l[j] - shift, high = r[j] - shift;
        answers.push_back((choose(high + 1, k[j] + 1) - choose(low, k[j] + 1) + MOD) % MOD);  // viz: plan
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    vector<int> l(q), r(q), k(q), d(q);
    for (int j = 0; j < q; j++) cin >> l[j] >> r[j] >> k[j] >> d[j];
    for (long long x : layouts(l, r, k, d)) cout << x << '\n';
    return 0;
}
