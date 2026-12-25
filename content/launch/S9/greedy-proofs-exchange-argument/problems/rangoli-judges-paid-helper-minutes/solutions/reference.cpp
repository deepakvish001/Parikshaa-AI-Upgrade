#include <bits/stdc++.h>
using namespace std;

// rangoli i: minutes t[i], judge at d[i], c[i] per bought minute, at most h[i]
long long leastCost(const vector<int>& t, const vector<int>& d, const vector<int>& c, const vector<int>& h) {
    int n = t.size();
    vector<int> order(n);
    iota(order.begin(), order.end(), 0);
    sort(order.begin(), order.end(), [&](int a, int b) { return d[a] < d[b]; });
    priority_queue<pair<int, int>, vector<pair<int, int>>, greater<pair<int, int>>> heap;
    long long now = 0, cost = 0;
    for (int k = 0; k < n; k++) {
        int i = order[k];
        now += t[i];
        heap.push({c[i], h[i]});  // viz: add
        while (now > d[i]) {
            if (heap.empty()) return -1;
            auto [price, left] = heap.top();
            heap.pop();
            int cut = (int)std::min<long long>(left, now - d[i]);
            now -= cut, cost += (long long)cut * price;  // viz: buy
            if (left > cut) heap.push({price, left - cut});
        }
    }
    return cost;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> t(n), d(n), c(n), h(n);
    for (int i = 0; i < n; i++) cin >> t[i] >> d[i] >> c[i] >> h[i];
    cout << leastCost(t, d, c, h) << '\n';
    return 0;
}
