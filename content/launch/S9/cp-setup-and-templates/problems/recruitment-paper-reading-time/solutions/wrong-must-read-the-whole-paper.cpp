#include <bits/stdc++.h>
using namespace std;

// a[i] minutes to solve question i, p[i] its marks. Return the most marks.
long long bestMarks(int T, int r, const vector<int>& a, const vector<int>& p) {
    vector<long long> table(T + 1, 0);
    long long best = 0;
    for (int k = 1; k <= (int)a.size(); k++) {
        int need = a[k - 1];
        for (int c = T; c >= need; c--) table[c] = max(table[c], table[c - need] + p[k - 1]);
        long long room = T - (long long)r * (long long)a.size();
        if (room >= 0) {
            best = max(best, table[room]);  // viz: stop
        }
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int n, T, r;
        cin >> n >> T >> r;
        vector<int> a(n), p(n);
        for (int i = 0; i < n; i++) cin >> a[i] >> p[i];
        cout << bestMarks(T, r, a, p) << '\n';
    }
    return 0;
}
