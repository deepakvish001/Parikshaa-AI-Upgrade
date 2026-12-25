#include <bits/stdc++.h>
using namespace std;

// parcels[i] = {l, r}. Return the smallest total cost.
long long cheapestRacks(const vector<pair<int, int>>& parcels, long long R, long long F) {
    vector<pair<int, int>> events;
    long long total = 0;
    for (auto [l, r] : parcels) {
        events.push_back({l, 1});
        events.push_back({r, -1});
        total += (r - l) * R;
    }
    sort(events.begin(), events.end());
    vector<pair<int, int>> idle;
    for (size_t i = 0; i < events.size();) {
        int day = events[i].first, need = 0;
        while (i < events.size() && events[i].first == day) need += events[i++].second;
        if (need < 0) idle.push_back({day, -need});  // viz: free
        while (need > 0 && !idle.empty()) {
            auto& [freed, count] = idle.back();
            int take = min(need, count);
            total += take * min((long long)((day - freed) * (int)R), F);
            need -= take;
            count -= take;
            if (count == 0) idle.pop_back();
        }
        if (need > 0) total += need * F;  // viz: fetch
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long R, F;
    cin >> n >> R >> F;
    vector<pair<int, int>> parcels(n);
    for (auto& p : parcels) cin >> p.first >> p.second;
    cout << cheapestRacks(parcels, R, F) << '\n';
    return 0;
}
