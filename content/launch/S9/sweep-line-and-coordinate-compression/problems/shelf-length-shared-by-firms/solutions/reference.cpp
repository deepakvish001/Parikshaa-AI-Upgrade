#include <bits/stdc++.h>
using namespace std;

// parcels[i] = {firm, l, r}. Return the length under at least k different firms.
int sharedLength(vector<array<int, 3>> parcels, int k) {
    sort(parcels.begin(), parcels.end());
    parcels.push_back({0, 0, 0});
    vector<pair<int, int>> events;
    int firm = 0, start = 0, end = 0;
    for (auto [f, l, r] : parcels) {
        if (f != firm || l > end) {
            if (firm) {
                events.push_back({start, 1});
                events.push_back({end, -1});
            }
            firm = f, start = l, end = r;
        } else {
            end = max(end, r);
        }
    }
    sort(events.begin(), events.end());
    int present = 0, last = 0, total = 0;
    for (auto [at, change] : events) {
        if (present >= k) total += at - last;
        present += change;  // viz: step
        last = at;
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<array<int, 3>> parcels(n);
    for (auto& p : parcels) cin >> p[0] >> p[1] >> p[2];
    cout << sharedLength(parcels, k) << '\n';
    return 0;
}
