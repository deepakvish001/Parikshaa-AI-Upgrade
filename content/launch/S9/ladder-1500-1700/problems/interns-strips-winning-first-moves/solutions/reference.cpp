#include <bits/stdc++.h>
using namespace std;

int winningMoves(const vector<int>& a, int k) {
    int total = 0;
    for (int x : a) total ^= x % (k + 1);
    if (total == 0) return 0;
    int ways = 0;
    for (int x : a) {
        int now = x % (k + 1);
        int want = now ^ total;
        if (want < now || (want <= k && x > k))
            ways++;  // viz: good
    }
    return ways;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    cout << winningMoves(a, k) << '\n';
    return 0;
}
