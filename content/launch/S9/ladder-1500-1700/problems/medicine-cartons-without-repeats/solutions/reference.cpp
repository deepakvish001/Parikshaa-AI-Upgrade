#include <bits/stdc++.h>
using namespace std;

// Cut c into blocks of at least L distinct numbers. Return the count mod 1000000007.
long long countPackings(int n, int L, const vector<int>& c) {
    const long long MOD = 1000000007;
    vector<long long> ways(n + 1, 0), prefix(n + 2, 0);
    ways[0] = 1;
    prefix[1] = 1;
    vector<int> seen(1000001, 0);
    int low = 0;
    for (int i = 1; i <= n; i++) {
        int x = c[i - 1];
        low = max(low, seen[x]);
        seen[x] = i;
        int high = i - L;
        if (high >= low) ways[i] = (prefix[high + 1] - prefix[low] + MOD) % MOD;
        prefix[i + 1] = (prefix[i] + ways[i]) % MOD;  // viz: strip
    }
    return ways[n];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, L;
    cin >> n >> L;
    vector<int> c(n);
    for (auto& x : c) cin >> x;
    cout << countPackings(n, L, c) << '\n';
    return 0;
}
