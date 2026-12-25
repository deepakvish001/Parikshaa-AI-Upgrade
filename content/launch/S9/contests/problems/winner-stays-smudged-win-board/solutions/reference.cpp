#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007;

long long power(long long base, long long e) {
    long long result = 1;
    for (; e > 0; e >>= 1, base = base * base % MOD)
        if (e & 1) result = result * base % MOD;
    return result;
}

long long countOrders(int n, const vector<int>& wins) {
    vector<long long> fact(n + 1, 1), inverse(n + 1, 1), ways(n + 2, 0);
    for (int i = 1; i <= n; i++) fact[i] = fact[i - 1] * i % MOD;
    inverse[n] = power(fact[n], MOD - 2);
    for (int i = n; i > 0; i--) inverse[i - 1] = inverse[i] * i % MOD;
    ways[n + 1] = 1;
    long long reach = 1;
    int forced = n + 1;
    for (int p = n; p >= 1; p--) {
        int w = wins[p - 1];
        if (w == -1) {
            ways[p] = reach;
        } else {
            int q = p > 1 ? p + w : w + 2;
            if (p < q && q <= forced) ways[p] = ways[q] * fact[q - 2] % MOD * inverse[p - 1] % MOD;
        }
        if (w > 0) {
            reach = ways[p];
            forced = p;
        } else {
            reach = (reach * (p - 1) + ways[p]) % MOD;  // viz: fold
        }
    }
    return ways[1];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> wins(n);
    for (int& w : wins) cin >> w;
    cout << countOrders(n, wins) << '\n';
    return 0;
}
