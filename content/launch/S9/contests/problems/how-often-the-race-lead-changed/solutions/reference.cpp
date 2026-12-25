#include <bits/stdc++.h>
using namespace std;

int leadChanges(int n, int m, const vector<pair<int, int>>& asha, const vector<pair<int, int>>& bela) {
    int i = 0, j = 0, last = 0, changes = 0;
    int leftA = asha[0].first, leftB = bela[0].first;
    long long gap = 0;
    while (i < n && j < m) {
        int step = min(leftA, leftB);
        gap += (long long)step * (asha[i].second - bela[j].second);  // viz: piece
        if (gap != 0) {
            int now = gap > 0 ? 1 : -1;
            if (last != 0 && now != last) changes++;
            last = now;
        }
        leftA -= step;
        leftB -= step;
        if (leftA == 0 && ++i < n) leftA = asha[i].first;
        if (leftB == 0 && ++j < m) leftB = bela[j].first;
    }
    return changes;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<pair<int, int>> asha(n), bela(m);
    for (auto& p : asha) cin >> p.first >> p.second;
    for (auto& p : bela) cin >> p.first >> p.second;
    cout << leadChanges(n, m, asha, bela) << '\n';
    return 0;
}
