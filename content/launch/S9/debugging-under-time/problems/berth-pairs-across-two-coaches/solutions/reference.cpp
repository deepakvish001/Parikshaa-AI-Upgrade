#include <bits/stdc++.h>
using namespace std;

// Count pairs from different coaches whose berth numbers differ by exactly d.
long long friendPairs(int n, int d, const vector<int>& coach, const vector<int>& berth) {
    map<long long, int> everyone;
    map<pair<int, long long>, int> same;
    long long total = 0;
    for (int i = 0; i < n; i++) {
        long long v = berth[i];
        for (long long u : set<long long>{v - d, v + d}) {
            auto a = everyone.find(u);
            if (a == everyone.end()) continue;
            total += a->second;  // viz: look
            auto b = same.find({coach[i], u});
            if (b != same.end()) total -= b->second;
        }
        everyone[v]++;
        same[{coach[i], v}]++;
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, d;
    cin >> n >> d;
    vector<int> coach(n), berth(n);
    for (int i = 0; i < n; i++) cin >> coach[i] >> berth[i];
    cout << friendPairs(n, d, coach, berth) << '\n';
    return 0;
}
