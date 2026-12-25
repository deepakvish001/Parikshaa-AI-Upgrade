#include <bits/stdc++.h>
using namespace std;

// Return the expected sum of the announced lengths, mod 1000000007.
long long announcedCoaches(int n, vector<int> a) {
    const long long MOD = 1000000007LL;
    vector<long long> inverse(n + 1, 1);
    for (int i = 2; i <= n; i++) inverse[i] = (MOD - MOD / i) * inverse[MOD % i] % MOD;
    sort(a.begin(), a.end());
    long long total = 0, share = 0;
    for (int i = 0; i < n; i++) {
        if (i == 0 || a[i] != a[i - 1]) share = inverse[n - i];
        total = (long long)((unsigned long long)total + (unsigned long long)(a[i] * share));
    }
    return total % MOD;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    cout << announcedCoaches(n, a) << '\n';
    return 0;
}
