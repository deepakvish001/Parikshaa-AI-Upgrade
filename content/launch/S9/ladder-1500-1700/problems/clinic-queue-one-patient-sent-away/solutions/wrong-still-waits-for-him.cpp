#include <bits/stdc++.h>
using namespace std;

// Patient i arrives at a[i] and needs d[i] minutes. Return {minute, patient from 1}.
pair<long long, int> earliestClose(int n, const vector<long long>& a, const vector<long long>& d) {
    vector<long long> value(n), after(n + 1, 0);
    long long rest = 0;
    for (int i = n - 1; i >= 0; i--) {
        rest += d[i];
        value[i] = a[i] + rest;
        after[i] = max(after[i + 1], value[i]);
    }
    long long best = LLONG_MAX, before = -1000000000000000000LL;
    int who = 0;
    for (int j = 0; j < n; j++) {
        long long close = max(max(before, value[j]) - d[j], after[j + 1]);
        if (close < best) {
            best = close;
            who = j + 1;
        }
        before = max(before, value[j]);
    }
    return {best, who};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n), d(n);
    for (int i = 0; i < n; i++) cin >> a[i] >> d[i];
    auto [minute, who] = earliestClose(n, a, d);
    cout << minute << ' ' << who << '\n';
    return 0;
}
