#include <bits/stdc++.h>
using namespace std;

// lo and hi hold shelves 1..n at index 0..n-1. Return {winning shelves, first push}.
pair<int, int> trolleyGame(const vector<int>& lo, const vector<int>& hi) {
    int n = lo.size();
    vector<int> near(2 * n + 2, n + 1);
    int wins = 0, first = -1;
    for (int i = n; i >= 1; i--) {
        int target = near[i + lo[i - 1]];
        bool winning = target <= n && target <= i + hi[i - 1];
        near[i] = winning ? near[i + 1] : i;  // viz: shelf
        wins += winning;
        if (i == 1 && winning) first = target;
    }
    return {wins, first};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> lo(n), hi(n);
    for (int i = 0; i < n; i++) cin >> lo[i] >> hi[i];
    auto [wins, first] = trolleyGame(lo, hi);
    cout << wins << ' ' << first << '\n';
    return 0;
}
