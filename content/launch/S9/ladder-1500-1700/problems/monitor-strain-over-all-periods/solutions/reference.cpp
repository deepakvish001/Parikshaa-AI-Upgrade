#include <bits/stdc++.h>
using namespace std;

// Return the sum of v * v over all periods, modulo 1000000007.
long long totalStrain(int n, const vector<int>& f) {
    const long long mod = 1000000007;
    vector<int> prefix(n + 1, 0);
    for (int i = 0; i < n; i++) prefix[i + 1] = prefix[i] ^ f[i];  // viz: add
    long long total = 0;
    for (int i = 0; i < 20; i++) {
        for (int j = 0; j < 20; j++) {
            long long seen[4] = {0};
            for (int p : prefix) seen[(p >> i & 1) * 2 + (p >> j & 1)]++;
            long long pairs = i == j ? seen[0] * seen[3] : seen[0] * seen[3] + seen[1] * seen[2];
            total = (total + pairs % mod * ((1LL << (i + j)) % mod)) % mod;
        }
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> f(n);
    for (int& x : f) cin >> x;
    cout << totalStrain(n, f) << '\n';
    return 0;
}
