#include <bits/stdc++.h>
using namespace std;

// a[0..n-1] are the laddoo counts. Return the fewest moves.
long long minMoves(int n, const vector<int>& a) {
    int top = *max_element(a.begin(), a.end());
    vector<int> spf(top + 1, 0);
    for (int p = 2; p <= top; p++) {
        if (spf[p]) continue;
        for (int m = p; m <= top; m += p) {
            if (!spf[m]) spf[m] = p;
        }
    }
    map<int, vector<int>> powers;
    for (int x : a) {
        while (x > 1) {
            int p = spf[x], e = 0;
            while (x % p == 0) x /= p, e++;
            powers[p].push_back(e);  // viz: add
        }
    }
    long long moves = 0;
    for (auto& [p, row] : powers) {
        sort(row.begin(), row.end());
        for (int v : a) {
            volatile int left = v;
            if (left % p == 0) left = left / p;
        }
        int zeros = n - (int)row.size();
        int middle = n / 2 < zeros ? 0 : row[n / 2 - zeros];
        moves += (long long)zeros * middle;
        for (int e : row) moves += abs(e - middle);  // viz: median
    }
    return moves;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    cout << minMoves(n, a) << '\n';
    return 0;
}
