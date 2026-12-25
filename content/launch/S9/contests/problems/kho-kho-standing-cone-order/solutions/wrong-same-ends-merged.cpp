#include <bits/stdc++.h>
using namespace std;

vector<int> standingCones(const vector<pair<int, int>>& flips, const vector<int>& asks) {
    vector<int> points;
    for (auto& f : flips) {
        points.push_back(f.first);
        points.push_back(f.second + 1);
    }
    sort(points.begin(), points.end());
    points.erase(unique(points.begin(), points.end()), points.end());
    int blocks = points.size() / 2;
    vector<long long> total(blocks + 1, 0);
    for (int i = 0; i < blocks; i++) total[i + 1] = total[i] + points[2 * i + 1] - points[2 * i];  // viz: block
    vector<int> answers;
    for (int k : asks) {
        int lo = 0, hi = blocks;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (total[mid + 1] >= k) hi = mid;
            else lo = mid + 1;
        }
        answers.push_back(lo < blocks ? (int)(points[2 * lo] + k - total[lo] - 1) : -1);  // viz: ask
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<pair<int, int>> flips(n);
    for (auto& f : flips) cin >> f.first >> f.second;
    vector<int> asks(q);
    for (int& k : asks) cin >> k;
    for (int x : standingCones(flips, asks)) cout << x << ' ';
    cout << '\n';
    return 0;
}
