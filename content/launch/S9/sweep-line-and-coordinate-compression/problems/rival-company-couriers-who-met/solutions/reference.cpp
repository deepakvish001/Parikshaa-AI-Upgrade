#include <bits/stdc++.h>
using namespace std;

// visits[i] = {l, r, company}. Return the number of rival pairs that meet.
long long rivalPairs(const vector<array<int, 3>>& visits) {
    vector<array<int, 3>> events;
    for (auto [l, r, company] : visits) {
        events.push_back({l, 1, company});
        events.push_back({r, -1, company});
    }
    sort(events.begin(), events.end());
    vector<int> same(visits.size() + 1, 0);
    long long pairs = 0;
    int inside = 0;
    for (auto [minute, change, company] : events) {
        if (change == 1) pairs += inside - same[company];  // viz: enter
        inside += change;
        same[company] += change;
    }
    return pairs;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<array<int, 3>> visits(n);
    for (auto& v : visits) cin >> v[0] >> v[1] >> v[2];
    cout << rivalPairs(visits) << '\n';
    return 0;
}
