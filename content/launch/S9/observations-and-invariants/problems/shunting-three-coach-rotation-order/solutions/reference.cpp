#include <bits/stdc++.h>
using namespace std;

// coach[i] is the number on the i-th coach from the front. Return the smallest order.
vector<int> smallestOrder(const vector<int>& coach) {
    int n = coach.size();
    if (n < 3) return coach;
    vector<int> order = coach;
    sort(order.begin(), order.end());
    if (adjacent_find(order.begin(), order.end()) != order.end()) return order;
    vector<bool> seen(n, false);
    int cycles = 0;
    for (int start = 0; start < n; start++) {
        if (seen[start]) continue;
        cycles++;
        for (int at = start; !seen[at];) {
            seen[at] = true;  // viz: walk
            at = lower_bound(order.begin(), order.end(), coach[at]) - order.begin();
        }
    }
    if ((n - cycles) % 2 == 1) swap(order[n - 2], order[n - 1]);
    return order;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> coach(n);
    for (int& x : coach) cin >> x;
    vector<int> answer = smallestOrder(coach);
    for (int i = 0; i < n; i++) cout << answer[i] << (i + 1 < n ? ' ' : '\n');
    return 0;
}
