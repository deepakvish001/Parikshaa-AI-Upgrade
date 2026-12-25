#include <bits/stdc++.h>
using namespace std;

// visits[i] = {l, r}. Return the minutes with exactly one courier inside.
long long watchMinutes(const vector<pair<int, int>>& visits) {
    vector<pair<int, int>> events;
    for (auto [l, r] : visits) {
        events.push_back({l, 1});
        events.push_back({r, -1});
    }
    sort(events.begin(), events.end());
    long long total = 0;
    int inside = 0, last = 0;
    for (auto [minute, change] : events) {
        if (inside == 1) total += minute - last;  // viz: gap
        inside += change;
        last = minute;
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<pair<int, int>> visits(n);
    for (auto& v : visits) cin >> v.first >> v.second;
    cout << watchMinutes(visits) << '\n';
    return 0;
}
