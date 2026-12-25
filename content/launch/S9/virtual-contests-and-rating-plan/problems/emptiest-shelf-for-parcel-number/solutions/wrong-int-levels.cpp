#include <bits/stdc++.h>
using namespace std;

// a[i] is the height of shelf i+1. Return the shelf of each asked parcel number.
vector<int> shelfOf(const vector<int>& a, const vector<long long>& asks) {
    int n = a.size(), q = asks.size();
    vector<int> order(n);
    for (int i = 0; i < n; i++) order[i] = i;
    sort(order.begin(), order.end(), [&](int x, int y) { return a[x] != a[y] ? a[x] < a[y] : x < y; });
    vector<int> need(n, 0);
    for (int m = 1; m < n; m++) need[m] = need[m - 1] + (long long)m * (a[order[m]] - a[order[m - 1]]);  // viz: need
    vector<array<int, 3>> jobs(q);
    for (int j = 0; j < q; j++) {
        int m = lower_bound(need.begin(), need.end(), (int)min(asks[j], (long long)INT_MAX)) - need.begin();
        jobs[j] = {m, (int)((asks[j] - need[m - 1] - 1) % m), j};
    }
    sort(jobs.begin(), jobs.end());
    vector<int> tree(n + 1, 0), answer(q);
    int top = 1, added = 0;
    while (top * 2 <= n) top *= 2;
    for (auto& [m, turn, j] : jobs) {
        for (; added < m; added++)
            for (int at = order[added] + 1; at <= n; at += at & -at) tree[at]++;
        int at = 0, left = turn + 1;
        for (int step = top; step; step >>= 1)
            if (at + step <= n && tree[at + step] < left) {
                at += step;
                left -= tree[at];
            }
        answer[j] = at + 1;  // viz: pick
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> a(n);
    for (int& v : a) cin >> v;
    vector<long long> asks(q);
    for (auto& t : asks) cin >> t;
    vector<int> answer = shelfOf(a, asks);
    for (int j = 0; j < q; j++) cout << answer[j] << (j + 1 < q ? ' ' : '\n');
    return 0;
}
