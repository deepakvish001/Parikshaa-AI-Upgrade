#include <bits/stdc++.h>
using namespace std;

// Each watch is {l, r, s, e}. Return {fewest tags, smallest delay}.
pair<int, int> quietStart(const vector<array<int, 4>>& watches, int D) {
    vector<int> starts, frees;
    for (auto& w : watches) {
        starts.push_back(w[2] - w[1]);
        frees.push_back(w[3] - w[0] + 1);
    }
    sort(starts.begin(), starts.end());
    sort(frees.begin(), frees.end());
    int n = watches.size(), i = 0, done = 0, best = n + 1, delay = 0;
    for (int j = -1; j < n; j++) {
        int d = j < 0 ? 0 : frees[j];
        if (d < 0 || d > D) continue;
        while (i < n && starts[i] <= d) i++;
        while (done < n && frees[done] <= d) done++;
        int tags = i - done;  // viz: try
        if (tags < best) {
            best = tags;
            delay = d;
        }
    }
    if (best > 0) return {1, 0};
    return {best, delay};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, D;
    cin >> n >> D;
    vector<array<int, 4>> watches(n);
    for (auto& w : watches)
        for (int& x : w) cin >> x;
    auto [tags, delay] = quietStart(watches, D);
    cout << tags << ' ' << delay << '\n';
    return 0;
}
