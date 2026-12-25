#include <bits/stdc++.h>
using namespace std;

long long totalLaps(int n, int L, const vector<int>& d) {
    vector<int> s = d;
    sort(s.begin(), s.end());
    vector<int> order;
    for (int x : s) order.push_back(x % L);
    sort(order.begin(), order.end());
    order.erase(unique(order.begin(), order.end()), order.end());
    int size = order.size();
    vector<int> tree(size + 1, 0);
    long long total = 0, lapsBefore = 0;
    for (int seen = 0; seen < n; seen++) {
        long long laps = s[seen] / L;
        int rest = s[seen] % L;
        int k = lower_bound(order.begin(), order.end(), rest) - order.begin() + 1;
        int atMost = 0;
        for (int i = k - 1; i > 0; i &= i - 1) atMost += tree[i];
        total += seen * laps - lapsBefore - (seen - atMost);  // viz: add
        lapsBefore += laps;
        for (int i = k; i <= size; i += i & -i) tree[i]++;
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, L;
    cin >> n >> L;
    vector<int> d(n);
    for (int& v : d) cin >> v;
    cout << totalLaps(n, L, d) << '\n';
    return 0;
}
