#include <bits/stdc++.h>
using namespace std;

long long winningMoves(int n, const vector<int>& a) {
    int total = 0;
    for (int x : a) {
        total ^= __builtin_popcount(x) % 3;  // viz: value
    }
    if (total == 0) return 0;
    long long ways = 0;
    for (int x : a) {
        int p = __builtin_popcount(x);
        int want = (p % 3) ^ total;
        if (p >= 1 && (p - 1) % 3 == want)
            ways += p;  // viz: one
        else if (p >= 2 && (p - 2) % 3 == want)
            ways += p * (p - 1) / 2;  // viz: two
    }
    return ways;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (auto& x : a) cin >> x;
    cout << winningMoves(n, a) << '\n';
    return 0;
}
