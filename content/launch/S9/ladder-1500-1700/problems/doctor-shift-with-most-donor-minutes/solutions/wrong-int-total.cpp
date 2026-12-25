#include <bits/stdc++.h>
using namespace std;

// Donor i stays from l[i] to r[i]; the shift lasts T minutes. Return the best total.
long long bestShift(int n, long long T, const vector<long long>& l, const vector<long long>& r) {
    vector<pair<long long, int>> bends;
    for (int i = 0; i < n; i++) {
        bends.push_back({l[i] - T, 1});
        bends.push_back({r[i] - T, -1});
        bends.push_back({l[i], -1});
        bends.push_back({r[i], 1});
    }
    sort(bends.begin(), bends.end());
    int value = 0, best = 0;
    long long slope = 0, last = bends[0].first;
    for (auto [at, change] : bends) {
        value += slope * (at - last);  // viz: bend
        if (value > best) best = value;
        slope += change;
        last = at;
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long T;
    cin >> n >> T;
    vector<long long> l(n), r(n);
    for (int i = 0; i < n; i++) cin >> l[i] >> r[i];
    cout << bestShift(n, T, l, r) << '\n';
    return 0;
}
