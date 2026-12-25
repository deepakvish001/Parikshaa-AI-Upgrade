#include <bits/stdc++.h>
using namespace std;

bool fits(const vector<int>& t, const vector<long long>& limits) {
    vector<pair<long long, int>> jobs;
    for (size_t i = 0; i < t.size(); i++) jobs.push_back({limits[i], t[i]});
    sort(jobs.begin(), jobs.end());
    long long now = 0;
    for (auto& job : jobs) {
        now += job.second;
        if (now > job.first) return false;
    }
    return true;
}
// order i: minutes t[i], promised minute d[i], fine per late minute w[i]
long long smallestWorstFine(const vector<int>& t, const vector<int>& d, const vector<int>& w) {
    vector<int> order(t.size());
    iota(order.begin(), order.end(), 0);
    sort(order.begin(), order.end(), [&](int a, int b) { return w[a] > w[b]; });
    long long now = 0, worst = 0;
    for (int i : order) {
        now += t[i];
        worst = std::max(worst, (long long)w[i] * (now - d[i]));
    }
    return worst;
    long long lo = 0, hi = (long long)*max_element(w.begin(), w.end()) * accumulate(t.begin(), t.end(), 0LL);
    vector<long long> limits(t.size());
    while (lo < hi) {
        long long mid = (lo + hi) / 2;
        for (size_t i = 0; i < t.size(); i++) limits[i] = d[i] + mid / w[i];
        if (fits(t, limits)) hi = mid;  // viz: try
        else lo = mid + 1;
    }
    return lo;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> t(n), d(n), w(n);
    for (int i = 0; i < n; i++) cin >> t[i] >> d[i] >> w[i];
    cout << smallestWorstFine(t, d, w) << '\n';
    return 0;
}
