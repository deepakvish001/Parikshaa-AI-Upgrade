#include <bits/stdc++.h>
using namespace std;

long long smallestFloat(const vector<int>& a, const vector<int>& b) {
    vector<pair<pair<int, long long>, int>> order;
    for (int i = 0; i < (int)a.size(); i++) {
        if (b[i] >= 0) order.push_back({{0, a[i]}, i});
        else order.push_back({{1, -((long long)a[i] + b[i])}, i});
    }
    sort(order.begin(), order.end());
    int change = 0;
    long long start = 0;
    for (auto& entry : order) {
        int i = entry.second;
        start = max(start, (long long)a[i] - change);
        change += b[i];  // viz: house
    }
    return start;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n), b(n);
    for (int i = 0; i < n; i++) cin >> a[i] >> b[i];
    cout << smallestFloat(a, b) << '\n';
    return 0;
}
