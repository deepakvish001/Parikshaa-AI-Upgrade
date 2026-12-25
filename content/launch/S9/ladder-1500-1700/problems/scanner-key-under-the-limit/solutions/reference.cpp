#include <bits/stdc++.h>
using namespace std;

// Return {key, total} for the best key from 0 to m.
pair<int, long long> bestKey(int n, int m, const vector<int>& a) {
    long long gain[30], base = 0;
    for (int v : a) base += v;
    for (int bit = 0; bit < 30; bit++) {
        long long ones = 0;
        for (int v : a) ones += v >> bit & 1;
        gain[bit] = (n - 2 * ones) * (1LL << bit);
    }
    auto value = [&](int x) {
        long long t = base;
        for (int b = 0; b < 30; b++)
            if (x >> b & 1) t += gain[b];
        return t;
    };
    int key = m;
    long long best = value(m);
    for (int drop = 0; drop < 30; drop++) {
        if (!(m >> drop & 1)) continue;
        int x = (m >> (drop + 1)) << (drop + 1);
        for (int b = 0; b < drop; b++)
            if (gain[b] > 0) x |= 1 << b;
        long long total = value(x);
        if (total > best || (total == best && x < key)) {  // viz: try
            key = x;
            best = total;
        }
    }
    return {key, best};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    auto [key, total] = bestKey(n, m, a);
    cout << key << ' ' << total << '\n';
    return 0;
}
