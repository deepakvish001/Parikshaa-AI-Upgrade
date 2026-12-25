#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007LL;
const int TOP = 100000;

static long long power_of(long long base, long long exp) {
    long long result = 1;
    for (; exp; exp >>= 1, base = base * base % MOD)
        if (exp & 1) result = result * base % MOD;
    return result;
}

// Return, for each order, the number of divisors of lcm(a[l..r]) modulo 1000000007.
vector<int> ringWays(int n, const vector<int>& a, int q, const vector<int>& l, const vector<int>& r) {
    vector<int> spf(TOP + 1, 0);
    for (int p = 2; p * p <= TOP; p++) {
        if (spf[p]) continue;
        for (int m = p * p; m <= TOP; m += p) if (!spf[m]) spf[m] = p;
    }
    long long drop[20] = {0};
    for (int k = 1; k < 20; k++) drop[k] = k * power_of(k + 1, MOD - 2) % MOD;
    vector<long long> tree(n + 1, 1);
    auto multiply = [&](int position, long long factor) {
        for (int i = n + 1 - position; i <= n; i += i & -i) tree[i] = tree[i] * factor % MOD;
    };
    vector<vector<int>> waiting(n + 1);
    for (int k = 0; k < q; k++) waiting[r[k]].push_back(k);
    vector<array<int, 18>> latest(TOP + 1, array<int, 18>{});
    vector<int> answers(q, 1);
    for (int position = 1; position <= n; position++) {
        int rest = a[position - 1];
        long long gain = 1;
        pair<int, long long> removed[20];
        int count_removed = 0;
        while (rest > 1) {
            int p = spf[rest] ? spf[rest] : rest, e = 0;
            while (rest % p == 0) {
                rest /= p;
                e++;
                int seen = latest[p][e];
                if (seen) removed[count_removed++] = {seen, drop[e]};
                latest[p][e] = position;
            }
            gain *= e + 1;
        }
        multiply(position, gain);  // viz: add
        for (int i = 0; i < count_removed; i++) {
            multiply(removed[i].first, removed[i].second);  // viz: move
        }
        for (int index : waiting[position]) {
            long long result = 1;
            for (int i = n + 1 - l[index]; i > 0; i &= i - 1) result = result * tree[i] % MOD;
            answers[index] = result;  // viz: ask
        }
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> a(n), l(q), r(q);
    for (int& v : a) cin >> v;
    for (int i = 0; i < q; i++) cin >> l[i] >> r[i];
    for (int v : ringWays(n, a, q, l, r)) cout << v << '\n';
    return 0;
}
