#include <bits/stdc++.h>
using namespace std;

// Dot i is at (x[i], y[i]), for i = 0..n-1. Return the fewest dots to add.
int dotsToAdd(int n, const vector<int>& x, const vector<int>& y) {
    map<int, vector<int>> rows;
    for (int i = 0; i < n; i++) rows[y[i]].push_back(x[i]);
    vector<long long> sums;
    for (auto& entry : rows) {
        for (int a : entry.second)
            for (int b : entry.second)
                sums.push_back((long long)a + b);  // viz: pair
    }
    sort(sums.begin(), sums.end());
    int best = 0, run = 0;
    for (size_t i = 0; i < sums.size(); i++) {
        run = (i > 0 && sums[i] == sums[i - 1]) ? run + 1 : 1;
        if (run > best) best = run;
    }
    return n - best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> x(n), y(n);
    for (int i = 0; i < n; i++) cin >> x[i] >> y[i];
    cout << dotsToAdd(n, x, y) << '\n';
    return 0;
}
