#include <bits/stdc++.h>
using namespace std;

long long leastWaiting(const vector<int>& v, vector<int> t) {
    priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<pair<long long, int>>> places;
    for (int x : v) places.push({x, x});
    sort(t.rbegin(), t.rend());
    long long total = 0;
    for (int kilos : t) {
        auto [price, speed] = places.top();
        places.pop();
        total += price * kilos;  // viz: order
        places.push({price + speed, speed});
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m, n;
    cin >> m >> n;
    vector<int> v(m), t(n);
    for (int& x : v) cin >> x;
    for (int& x : t) cin >> x;
    cout << leastWaiting(v, t) << '\n';
    return 0;
}
