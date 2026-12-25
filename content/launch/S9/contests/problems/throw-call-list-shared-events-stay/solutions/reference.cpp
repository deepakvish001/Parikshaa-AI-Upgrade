#include <bits/stdc++.h>
using namespace std;

// a[i] is the code of athlete i from the front. Return the codes of the smallest line.
vector<int> smallestOrder(int n, const vector<int>& a) {
    vector<int> last(20, -1), waiting(n, 0);
    vector<vector<int>> later(n);
    for (int i = 0; i < n; i++) {
        for (int bit = 0; bit < 20; bit++) {
            if (!(a[i] >> bit & 1)) continue;
            int j = last[bit];
            if (j >= 0) {
                later[j].push_back(i);
                waiting[i]++;
            }
            last[bit] = i;
        }
    }
    priority_queue<pair<int, int>, vector<pair<int, int>>, greater<pair<int, int>>> ready;
    for (int i = 0; i < n; i++)
        if (waiting[i] == 0) ready.push({a[i], i});
    vector<int> order;
    while (!ready.empty()) {
        auto [code, i] = ready.top();
        ready.pop();
        order.push_back(code);  // viz: call
        for (int k : later[i])
            if (--waiting[k] == 0) ready.push({a[k], k});
    }
    return order;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    vector<int> order = smallestOrder(n, a);
    for (int i = 0; i < n; i++) cout << order[i] << (i + 1 < n ? ' ' : '\n');
    return 0;
}
