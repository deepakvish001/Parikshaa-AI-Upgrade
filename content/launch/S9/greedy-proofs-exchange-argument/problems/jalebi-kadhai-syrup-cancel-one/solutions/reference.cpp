#include <bits/stdc++.h>
using namespace std;

pair<long long, int> bestCancel(const vector<int>& fry, const vector<int>& soak) {
    int n = fry.size();
    vector<pair<pair<int, int>, int>> order;
    for (int i = 0; i < n; i++) {
        if (fry[i] <= soak[i]) order.push_back({{0, fry[i]}, i});
        else order.push_back({{1, -soak[i]}, i});
    }
    sort(order.begin(), order.end());
    long long rest = 0, fried = 0;
    for (int x : soak) rest += x;
    vector<long long> value(n), after(n + 1, 0);
    for (int k = 0; k < n; k++) {
        int i = order[k].second;
        fried += fry[i];
        value[k] = fried + rest;  // viz: corner
        rest -= soak[i];
    }
    for (int k = n - 1; k >= 0; k--) after[k] = max(after[k + 1], value[k]);
    long long before = 0;
    pair<long long, int> best{LLONG_MAX, 0};
    for (int k = 0; k < n; k++) {
        int i = order[k].second;
        long long finish = 0;
        if (k > 0) finish = before - soak[i];
        if (k < n - 1) finish = max(finish, after[k + 1] - fry[i]);
        best = min(best, make_pair(finish, i + 1));
        before = max(before, value[k]);
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> fry(n), soak(n);
    for (int i = 0; i < n; i++) cin >> fry[i] >> soak[i];
    auto [minute, which] = bestCancel(fry, soak);
    cout << minute << ' ' << which << '\n';
    return 0;
}
