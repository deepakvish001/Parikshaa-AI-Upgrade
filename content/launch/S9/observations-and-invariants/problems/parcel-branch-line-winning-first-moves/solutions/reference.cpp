#include <bits/stdc++.h>
using namespace std;

// p[v] is the next station of v (v = 2..n), a[v] its parcels; index 0 is unused. Return the count.
int winningMoves(int n, const vector<int>& p, const vector<int>& a) {
    vector<int> odd(n + 1, 0);
    int mix = 0;
    for (int v = 2; v <= n; v++) {
        odd[v] = 1 - odd[p[v]];  // viz: depth
        if (odd[v]) mix ^= a[v];
    }
    int moves = 0;
    for (int v = 2; v <= n; v++) {
        long long send;
        if (odd[v]) send = (long long)a[v] - (a[v] ^ mix);
        else send = (long long)(a[p[v]] ^ mix) - a[p[v]];
        if (send >= 1 && send <= a[v]) moves++;  // viz: count
    }
    return moves;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> p(n + 1, 0), a(n + 1, 0);
    for (int v = 2; v <= n; v++) cin >> p[v];
    for (int v = 1; v <= n; v++) cin >> a[v];
    cout << winningMoves(n, p, a) << '\n';
    return 0;
}
