#include <bits/stdc++.h>
using namespace std;

// Booking i runs from l[i] up to r[i]. Return {beds, bookings that help}.
pair<int, int> savingBookings(int n, const vector<int>& l, const vector<int>& r) {
    vector<pair<int, int>> events;
    for (int i = 0; i < n; i++) {
        events.push_back({l[i], 1});
        events.push_back({r[i], -1});
    }
    sort(events.begin(), events.end(), [](const pair<int, int>& a, const pair<int, int>& b) {
        return a.first != b.first ? a.first < b.first : a.second > b.second;
    });
    int cur = 0, peak = 0, first = 0, last = 0;
    for (auto [time, change] : events) {
        cur += change;  // viz: sweep
        if (cur > peak) {
            peak = cur;
            first = time;
        } else if (change < 0 && cur == peak - 1) {
            last = time;
        }
    }
    int helpful = 0;
    for (int i = 0; i < n; i++)
        if (l[i] <= first && r[i] >= last) helpful++;
    return {peak, helpful};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> l(n), r(n);
    for (int i = 0; i < n; i++) cin >> l[i] >> r[i];
    auto [beds, helpful] = savingBookings(n, l, r);
    cout << beds << ' ' << helpful << '\n';
    return 0;
}
