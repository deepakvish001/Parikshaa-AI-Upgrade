#include <bits/stdc++.h>
using namespace std;

const int TOP = 100000;
static int spf[TOP + 1];

// all products of different primes of value, each with weight +j or -j (j = number of primes)
static int terms(int value, int* d, int* w) {
    int size = 1;
    d[0] = 1;
    w[0] = 0;
    while (value > 1) {
        int p = spf[value] ? spf[value] : value;
        while (value % p == 0) value /= p;
        for (int i = 0; i < size; i++) {
            d[size + i] = d[i] * p;
            w[size + i] = w[i] + 1;
        }
        size *= 2;
    }
    return size;
}

// Return, for each visitor, the stalls in [l, r] sharing exactly one prime with x.
vector<int> countOne(int n, const vector<int>& a, int q, const vector<int>& l, const vector<int>& r, const vector<int>& x) {
    for (int p = 2; p * p <= TOP; p++) {
        if (spf[p]) continue;
        for (int m = p * p; m <= TOP; m += p) if (!spf[m]) spf[m] = p;
    }
    vector<vector<int>> where(TOP + 1);
    int d[64], w[64];
    for (int i = 0; i < n; i++) {
        int size = terms(a[i], d, w);
        for (int t = 1; t < size; t++) where[d[t]].push_back(i + 1);
    }
    vector<int> answers(q);
    for (int k = 0; k < q; k++) {
        int size = terms(x[k], d, w);
        int total = 0;
        for (int t = 1; t < size; t++) {
            const vector<int>& spots = where[d[t]];
            int inside = upper_bound(spots.begin(), spots.end(), r[k]) - lower_bound(spots.begin(), spots.end(), l[k]);
            total += (w[t] % 2 ? w[t] : -w[t]) * inside;  // viz: term
        }
        answers[k] = total;
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> a(n), l(q), r(q), x(q);
    for (int& v : a) cin >> v;
    for (int i = 0; i < q; i++) cin >> l[i] >> r[i] >> x[i];
    for (int v : countOne(n, a, q, l, r, x)) cout << v << '\n';
    return 0;
}
