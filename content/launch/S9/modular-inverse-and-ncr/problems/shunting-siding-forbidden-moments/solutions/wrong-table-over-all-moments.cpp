#include <bits/stdc++.h>
using namespace std;

int countShunts(int n, int k, vector<pair<int, int>> red) {
    const long long mod = 1000000007;
    int size = 2 * n + 1;
    vector<long long> fact(size + 1, 1), inv(size + 1, 1);
    for (int i = 1; i <= size; i++) fact[i] = fact[i - 1] * i % mod;
    long long base = fact[size], e = mod - 2, r = 1;
    while (e > 0) {
        if (e & 1) r = r * base % mod;
        base = base * base % mod;
        e >>= 1;
    }
    inv[size] = r;
    for (int i = size; i > 0; i--) inv[i - 1] = inv[i] * i % mod;
    // ways from (a, b) to (i, j) that never have more pulls than pushes
    auto walks = [&](int a, int b, int i, int j) -> long long {
        int di = i - a, dj = j - b, h = a - b;
        long long path = inv[di] * inv[dj] % mod;
        if (dj > h) path = (path - inv[di + h + 1] * inv[dj - h - 1] % mod + mod) % mod;
        return fact[di + dj] * path % mod;
    };
    {
        set<pair<int, int>> bad(red.begin(), red.end());
        vector<long long> row(n + 1, 0);
        for (int i = 0; i <= n; i++) {
            for (int j = 0; j <= i; j++) {
                long long v = i == 0 ? 1 : (j < i ? row[j] : 0) + (j > 0 ? row[j - 1] : 0);
                row[j] = bad.count({i, j}) ? 0 : v % mod;
            }
        }
        return row[n];
    }
    sort(red.begin(), red.end());
    for (auto& p : red)
        if (p.first == n && p.second == n) return 0;
    red.push_back({n, n});
    vector<long long> ways(red.size(), 0);
    for (size_t t = 0; t < red.size(); t++) {
        auto [i, j] = red[t];
        long long first = walks(0, 0, i, j);
        for (size_t u = 0; u < t; u++) {
            auto [a, b] = red[u];
            if (b <= j) first = (first + (mod - ways[u]) * walks(a, b, i, j)) % mod;
        }
        ways[t] = first;  // viz: point
    }
    return ways.back();
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<pair<int, int>> red(k);
    for (auto& p : red) cin >> p.first >> p.second;
    cout << countShunts(n, k, red) << '\n';
    return 0;
}
