#include <bits/stdc++.h>
using namespace std;

const long long INF = 1000000000000000000LL;

struct Stretch {
    long long s, e;
    bool wall;
};

long long windowsFromStarts(const vector<Stretch>& bad, long long d) {
    long long best = 0;
    size_t j = 0;
    for (size_t i = 1; i < bad.size(); i++) {
        if (bad[i].wall) continue;
        long long end = bad[i].s + d;
        j = max(j, i);
        while (!bad[j].wall && bad[j].e <= end) j++;
        long long stop = bad[j].wall ? bad[j].s : max(bad[j].s, end);
        best = max(best, stop - bad[i - 1].e);  // viz: window
    }
    return best;
}
// shifts[i] = {l, r}. Return the longest service time with one spare of d minutes.
long long longestRun(const vector<pair<int, int>>& shifts, int k, int d) {
    vector<pair<long long, int>> events;
    for (auto [l, r] : shifts) {
        events.push_back({l, 1});
        events.push_back({r, -1});
    }
    sort(events.begin(), events.end());
    vector<Stretch> bad;
    int cover = 0;
    long long last = -INF;
    for (size_t i = 0; i < events.size();) {
        long long t = events[i].first;
        if (cover < k) bad.push_back({last, t, cover < k - 1});
        while (i < events.size() && events[i].first == t) cover += events[i++].second;  // viz: event
        last = t;
    }
    bad.push_back({last, INF, cover < k - 1});
    long long best = 0;
    for (size_t i = 1; i < bad.size(); i++) best = max(best, bad[i].s - bad[i - 1].e);
    vector<Stretch> mirror;
    for (size_t i = bad.size(); i-- > 0;) mirror.push_back({-bad[i].e, -bad[i].s, bad[i].wall});
    best = max(best, windowsFromStarts(bad, d));
    best = max(best, windowsFromStarts(mirror, d));
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k, d;
    cin >> n >> k >> d;
    vector<pair<int, int>> shifts(n);
    for (auto& s : shifts) cin >> s.first >> s.second;
    cout << longestRun(shifts, k, d) << '\n';
    return 0;
}
