#include <bits/stdc++.h>
using namespace std;

// acts are [l[i], r[i]], breaks are [a[j], b[j]]; all ends are included
int fewestPhotos(const vector<int>& l, const vector<int>& r, const vector<int>& a, const vector<int>& b) {
    vector<pair<int, int>> raw, breaks;
    for (size_t j = 0; j < a.size(); j++) raw.push_back({a[j], b[j]});
    sort(raw.begin(), raw.end());
    for (auto& x : raw) {
        if (!breaks.empty() && x.first <= (long long)breaks.back().second + 1)
            breaks.back().second = std::max(breaks.back().second, x.second);
        else
            breaks.push_back(x);
    }
    vector<int> order(l.size());
    iota(order.begin(), order.end(), 0);
    sort(order.begin(), order.end(), [&](int x, int y) { return l[x] < l[y]; });
    int photos = 0, last = 0;
    for (size_t k = 0; k < order.size(); k++) {
        int begin = l[order[k]], t = r[order[k]];  // viz: act
        if (begin <= last) continue;
        auto it = upper_bound(breaks.begin(), breaks.end(), make_pair(t, INT_MAX));
        if (it != breaks.begin() && (it - 1)->second >= t) t = (it - 1)->first - 1;
        if (t < begin) return -1;
        photos++, last = t;  // viz: shot
    }
    return photos;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> l(n), r(n), a(m), b(m);
    for (int i = 0; i < n; i++) cin >> l[i] >> r[i];
    for (int j = 0; j < m; j++) cin >> a[j] >> b[j];
    cout << fewestPhotos(l, r, a, b) << '\n';
    return 0;
}
