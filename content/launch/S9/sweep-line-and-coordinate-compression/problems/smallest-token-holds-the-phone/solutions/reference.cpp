#include <bits/stdc++.h>
using namespace std;

// visits[i] = {l, r} of token i + 1. Return the minutes for every token.
vector<int> phoneMinutes(const vector<pair<int, int>>& visits) {
    int n = visits.size();
    vector<int> moments;
    vector<pair<int, int>> order;
    for (int i = 0; i < n; i++) {
        moments.push_back(visits[i].first);
        moments.push_back(visits[i].second);
        order.push_back({visits[i].first, i});
    }
    sort(moments.begin(), moments.end());
    moments.erase(unique(moments.begin(), moments.end()), moments.end());
    sort(order.begin(), order.end());
    vector<int> held(n, 0);
    priority_queue<int, vector<int>, greater<int>> heap;
    int taken = 0;
    for (size_t k = 0; k + 1 < moments.size(); k++) {
        int now = moments[k];
        while (taken < n && order[taken].first <= now) heap.push(order[taken++].second);
        while (!heap.empty() && visits[heap.top()].second <= now) heap.pop();
        if (!heap.empty()) held[heap.top()] += moments[k + 1] - now;  // viz: hold
    }
    return held;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<pair<int, int>> visits(n);
    for (auto& v : visits) cin >> v.first >> v.second;
    vector<int> held = phoneMinutes(visits);
    for (int i = 0; i < n; i++) cout << held[i] << (i + 1 < n ? ' ' : '\n');
    return 0;
}
