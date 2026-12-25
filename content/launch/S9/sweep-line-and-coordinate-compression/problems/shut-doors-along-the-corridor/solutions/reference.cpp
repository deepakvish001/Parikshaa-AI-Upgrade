#include <bits/stdc++.h>
using namespace std;

// doors[i] = {p, a, b} by position. Return the arrival minute of every start.
vector<int> arrivals(int L, const vector<array<int, 3>>& doors, const vector<int>& starts) {
    vector<int> points = starts;
    for (auto [p, a, b] : doors) points.push_back(b - p);
    sort(points.begin(), points.end());
    points.erase(unique(points.begin(), points.end()), points.end());
    int size = points.size();
    vector<int> stamp(2 * size, 0), value(2 * size, 0);
    auto at = [&](int v) { return int(lower_bound(points.begin(), points.end(), v) - points.begin()); };
    auto read = [&](int i) {
        int newest = 0, result = points[i];
        for (int node = i + size; node; node >>= 1)
            if (stamp[node] > newest) newest = stamp[node], result = value[node];
        return result;
    };
    int step = 0;
    for (int i = (int)doors.size() - 1; i >= 0; i--) {
        auto [p, a, b] = doors[i];
        int low = at(a - p), high = at(b - p);
        int target = read(high);
        step++;  // viz: door
        for (int l = low + size, r = high + size; l < r; l >>= 1, r >>= 1) {
            if (l & 1) stamp[l] = step, value[l] = target, l++;
            if (r & 1) --r, stamp[r] = step, value[r] = target;
        }
    }
    vector<int> result;
    for (int s : starts) {
        result.push_back(read(at(s)) + L);  // viz: porter
    }
    return result;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int L, n, q;
    cin >> L >> n >> q;
    vector<array<int, 3>> doors(n);
    for (auto& d : doors) cin >> d[0] >> d[1] >> d[2];
    vector<int> starts(q);
    for (int& s : starts) cin >> s;
    vector<int> answer = arrivals(L, doors, starts);
    for (size_t i = 0; i < answer.size(); i++) cout << (i ? " " : "") << answer[i];
    cout << '\n';
    return 0;
}
