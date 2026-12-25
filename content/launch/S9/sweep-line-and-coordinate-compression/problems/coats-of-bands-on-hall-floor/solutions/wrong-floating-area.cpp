#include <bits/stdc++.h>
using namespace std;

vector<long long> lengths(int size, const vector<pair<int, int>>& ends) {
    vector<pair<int, int>> events = {{0, 0}, {size, 0}};
    for (auto [a, b] : ends) {
        events.push_back({a, 1});
        events.push_back({b, -1});
    }
    sort(events.begin(), events.end());
    vector<long long> length(ends.size() + 1, 0);
    int cover = 0, last = 0;
    for (auto [at, change] : events) {
        length[cover] += at - last;  // viz: cut
        cover += change;
        last = at;
    }
    return length;
}
// bands[i] = {t, a, b}. Return the area with at least k coats.
long long coatArea(int W, int H, int k, const vector<array<int, 3>>& bands) {
    vector<pair<int, int>> v, h;
    for (auto [t, a, b] : bands) (t == 1 ? v : h).push_back({a, b});
    vector<long long> across = lengths(W, v), down = lengths(H, h);
    int m = down.size();
    vector<long long> atLeast(m + 1, 0);
    for (int j = m - 1; j >= 0; j--) atLeast[j] = atLeast[j + 1] + down[j];
    double area = 0;
    for (int i = 0; i < (int)across.size(); i++) {
        int need = max(0, k - i);
        if (need < m) area += across[i] * atLeast[need];
    }
    return (long long)area;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int W, H, k, n;
    cin >> W >> H >> k >> n;
    vector<array<int, 3>> bands(n);
    for (auto& b : bands) cin >> b[0] >> b[1] >> b[2];
    cout << coatArea(W, H, k, bands) << '\n';
    return 0;
}
