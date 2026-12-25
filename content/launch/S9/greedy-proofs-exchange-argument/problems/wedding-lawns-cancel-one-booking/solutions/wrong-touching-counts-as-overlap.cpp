#include <bits/stdc++.h>
using namespace std;

pair<int, int> cancelOne(const vector<int>& s, const vector<int>& e) {
    int n = s.size();
    vector<pair<int, int>> events;
    for (int x : s) events.push_back({x, 1});
    for (int x : e) events.push_back({x, -1});
    sort(events.begin(), events.end(), [](const pair<int, int>& a, const pair<int, int>& b) {
        return a.first != b.first ? a.first < b.first : a.second > b.second;
    });
    int running = 0, peak = 0, first = 0, last = 0;
    for (int k = 0; k < 2 * n; k++) {
        running += events[k].second;  // viz: event
        if (running > peak) {
            peak = running;
            first = events[k].first;
            last = events[k + 1].first;
        } else if (running == peak && events[k].second == 1) {
            last = events[k + 1].first;
        }
    }
    int covering = 0;
    for (int i = 0; i < n; i++)
        if (s[i] <= first && e[i] >= last) covering++;
    if (covering) return {peak - 1, covering};
    return {peak, n};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> s(n), e(n);
    for (int i = 0; i < n; i++) cin >> s[i] >> e[i];
    auto [lawns, ways] = cancelOne(s, e);
    cout << lawns << ' ' << ways << '\n';
    return 0;
}
