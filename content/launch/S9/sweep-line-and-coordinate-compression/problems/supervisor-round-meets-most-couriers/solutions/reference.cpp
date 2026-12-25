#include <bits/stdc++.h>
using namespace std;

// couriers[i] = {l, r}. Return {couriers met, starting minute}.
pair<int, int> bestRound(const vector<pair<int, int>>& couriers, int d) {
    vector<pair<int, int>> events;
    for (auto [l, r] : couriers) {
        events.push_back({max(0, l - d + 1), 1});
        events.push_back({r, -1});
    }
    sort(events.begin(), events.end());
    int best = 0, start = 0, inside = 0;
    for (auto [minute, change] : events) {
        inside += change;  // viz: move
        if (inside > best) {
            best = inside;
            start = minute;
        }
    }
    return {best, start};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, d;
    cin >> n >> d;
    vector<pair<int, int>> couriers(n);
    for (auto& c : couriers) cin >> c.first >> c.second;
    auto [met, start] = bestRound(couriers, d);
    cout << met << ' ' << start << '\n';
    return 0;
}
