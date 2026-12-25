#include <bits/stdc++.h>
using namespace std;

// a[i] is the code of the i-th locker. Return the number of reachable rows modulo 1000000007.
long long countRows(const vector<int>& a) {
    const long long mod = 1000000007;
    unordered_map<int, int> times;
    times.reserve(a.size() * 2);
    int prefix = 0;
    long long ways = 1, repeats = 1;
    for (size_t i = 0; i + 1 < a.size(); i++) {
        prefix ^= a[i];
        int now = ++times[prefix];
        ways = ways * (long long)(i + 1) % mod;
        repeats = repeats * now % mod;  // viz: add
    }
    long long result = ways, base = repeats, e = mod - 2;
    while (e > 0) {
        if (e & 1) result = result * base % mod;
        base = base * base % mod;
        e >>= 1;
    }
    return result;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    cout << countRows(a) << '\n';
    return 0;
}
