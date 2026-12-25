#include <bits/stdc++.h>
using namespace std;

// volunteer i is on duty on [l[i], r[i]], both ends included
int fewestCaptains(const vector<int>& l, const vector<int>& r) {
    int n = l.size();
    vector<int> byStart(n), order(n);
    iota(byStart.begin(), byStart.end(), 0);
    order = byStart;
    sort(byStart.begin(), byStart.end(), [&](int a, int b) { return l[a] < l[b]; });
    sort(order.begin(), order.end(), [&](int a, int b) { return r[a] < r[b]; });
    int at = 0, far = 0, reach = 0, captains = 0;
    for (int k = 0; k < n; k++) {
        int j = order[k];  // viz: look
        if (l[j] <= reach) continue;
        while (at < n && l[byStart[at]] <= r[j]) {
            far = std::max(far, r[byStart[at]]);
            at++;
        }
        reach = far, captains++;  // viz: pick
    }
    return captains;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> l(n), r(n);
    for (int i = 0; i < n; i++) cin >> l[i] >> r[i];
    cout << fewestCaptains(l, r) << '\n';
    return 0;
}
