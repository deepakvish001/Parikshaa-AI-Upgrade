#include <bits/stdc++.h>
using namespace std;

pair<long long, long long> bestTruck(int n, const vector<int>& v, const vector<pair<int, int>>& pairs) {
    vector<long long> bad(n, 0);
    for (auto& e : pairs) {
        bad[e.first - 1] |= 1LL << (e.second - 1);
        bad[e.second - 1] |= 1LL << (e.first - 1);
    }
    int half = n / 2;
    int rest = n - half;
    vector<long long> best(1 << rest, 0), ways(1 << rest, 1);
    for (int i = 0; i < rest; i++) {
        int clash = (int)(bad[half + i] >> half);
        for (int mask = 0; mask < (1 << i); mask++) {
            int keep = mask & ~clash;
            long long top = best[mask], number = ways[mask];
            long long take = best[keep] + v[half + i];
            if (take > top) {
                top = take;
                number = ways[keep];
            } else if (take == top) {
                number += ways[keep];
            }
            best[(1 << i) | mask] = top;
            ways[(1 << i) | mask] = number;
        }
        long long now = best[(2 << i) - 1];  // viz: table
        (void)now;
    }
    long long answer = 0, count_sets = 0;
    for (int used = 0; used < (1 << half); used++) {
        long long total = 0;
        int free_mask = (1 << rest) - 1;
        bool clean = true;
        for (int i = 0; i < half; i++) {
            if (!(used >> i & 1)) continue;
            if (bad[i] & used) {
                clean = false;
                break;
            }
            total += v[i];
            free_mask &= ~(int)(bad[i] >> half);
        }
        if (!clean) continue;
        long long whole = (int)(total + best[free_mask]);
        if (whole > answer) {
            answer = whole;
            count_sets = ways[free_mask];
        } else if (whole == answer) {
            count_sets += ways[free_mask];
        }
        long long seen = answer;  // viz: join
        (void)seen;
    }
    return {answer, count_sets};
}

int main() {
    int n, m;
    cin >> n >> m;
    vector<int> v(n);
    for (auto& x : v) cin >> x;
    vector<pair<int, int>> pairs(m);
    for (auto& e : pairs) cin >> e.first >> e.second;
    auto answer = bestTruck(n, v, pairs);
    cout << answer.first << ' ' << answer.second << '\n';
    return 0;
}
