#include <bits/stdc++.h>
using namespace std;

long long minSwitches(const string& facing, int k) {
    long long best = -1;
    int n = facing.size();
    for (int first = facing[0] == 'R' ? 1 : 0, once = 0; once < 1; once++) {
        vector<int> balance(k, 0);
        long long total = 0;
        for (int i = 0; i < n; i++) {
            int have = facing[i] == 'R' ? 1 : 0;
            int want = (i + first) % 2;
            balance[i % k] += have - want;
            total += abs(balance[i % k]);  // viz: walk
        }
        bool fits = all_of(balance.begin(), balance.end(), [](int b) { return b == 0; });
        if (fits && (best < 0 || total < best)) best = total;
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    string facing;
    cin >> n >> k >> facing;
    cout << minSwitches(facing, k) << '\n';
    return 0;
}
