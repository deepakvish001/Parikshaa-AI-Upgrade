#include <bits/stdc++.h>
using namespace std;

// shifts[i] = {l, r}. Return the longest time with at least k packers.
int longestStretch(const vector<pair<int, int>>& shifts, int k) {
    map<int, int> change;
    for (auto [l, r] : shifts) {
        change[l]++;
        change[r]--;
    }
    int best = 0, inside = 0, start = -1;
    for (auto [minute, delta] : change) {
        inside += delta;  // viz: move
        if (inside >= k && start < 0) start = minute;
        else if (inside < k && start >= 0) {
            best = max(best, minute - start);
            start = -1;
        }
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<pair<int, int>> shifts(n);
    for (auto& s : shifts) cin >> s.first >> s.second;
    cout << longestStretch(shifts, k) << '\n';
    return 0;
}
