#include <bits/stdc++.h>
using namespace std;

// p[i - 1] is the clerk at counter i. Return {swaps, rotations}.
pair<int, int> restoreCounters(const vector<int>& p) {
    int n = p.size();
    vector<bool> seen(n, false);
    int odd = 0, even = 0, swaps = 0;
    for (int start = 0; start < n; start++) {
        if (seen[start]) continue;
        int length = 0;
        for (int at = start; !seen[at]; at = p[at] - 1) {
            seen[at] = true;
            length++;
        }
        if (length % 2) odd++;
        else even++;
        swaps = even % 2;  // viz: cycle
    }
    return {swaps, (n - odd - 2 * swaps) / 2};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> p(n);
    for (int& x : p) cin >> x;
    auto [swaps, rotations] = restoreCounters(p);
    cout << swaps << ' ' << rotations << '\n';
    return 0;
}
