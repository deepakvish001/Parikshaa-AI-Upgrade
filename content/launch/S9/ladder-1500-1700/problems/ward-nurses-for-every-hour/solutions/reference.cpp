#include <bits/stdc++.h>
using namespace std;

int fewestNurses(const vector<int>& need, const vector<pair<int, int>>& blocks) {
    int m = need.size();
    vector<vector<int>> starts(m + 2);
    for (auto& b : blocks) starts[b.first].push_back(b.second);
    vector<int> leaving(m + 2, 0);
    priority_queue<int> waiting;
    int on = 0, called = 0;
    for (int h = 1; h <= m; h++) {
        for (int r : starts[h]) waiting.push(r);
        on -= leaving[h];
        while (on < need[h - 1]) {
            if (waiting.empty() || waiting.top() < h) return -1;
            int end = waiting.top();
            waiting.pop();
            leaving[end + 1]++;
            on++;  // viz: call
            called++;
        }
    }
    return called;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m, n;
    cin >> m >> n;
    vector<int> need(m);
    for (int& x : need) cin >> x;
    vector<pair<int, int>> blocks(n);
    for (auto& b : blocks) cin >> b.first >> b.second;
    cout << fewestNurses(need, blocks) << '\n';
    return 0;
}
