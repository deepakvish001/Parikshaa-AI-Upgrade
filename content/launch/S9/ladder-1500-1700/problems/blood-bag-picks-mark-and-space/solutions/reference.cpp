#include <bits/stdc++.h>
using namespace std;

static vector<pair<int, long long>> picks(const vector<int>& v, const vector<int>& g, int from, int to) {
    vector<pair<int, long long>> found = {{0, 0}};
    for (int i = from; i < to; i++) {
        int before = found.size();
        for (int j = 0; j < before; j++) found.push_back({found[j].first ^ g[i], found[j].second + v[i]});
    }
    return found;
}

// Return the number of accepted picks.
long long countPicks(int n, long long C, int T, const vector<int>& v, const vector<int>& g) {
    auto right = picks(v, g, n / 2, n);
    sort(right.begin(), right.end());
    long long total = 0;
    for (auto [x, s] : picks(v, g, 0, n / 2)) {
        int want = T ^ x;
        auto low = lower_bound(right.begin(), right.end(), make_pair(want, -1LL));
        auto high = upper_bound(right.begin(), right.end(), make_pair(want, C - s));
        if (high > low) total += high - low;  // viz: join
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, T;
    long long C;
    cin >> n >> C >> T;
    vector<int> v(n), g(n);
    for (int& x : v) cin >> x;
    for (int& x : g) cin >> x;
    cout << countPicks(n, C, T, v, g) << '\n';
    return 0;
}
