#include <bits/stdc++.h>
using namespace std;

long long countChoices(int n, int k, const vector<int>& a, const vector<int>& b, const vector<int>& c) {
    auto group = [&](const vector<int>& values) {
        map<int, long long> counts;
        for (int x : values) counts[__gcd(x, k)]++;
        return vector<pair<int, long long>>(counts.begin(), counts.end());
    };
    auto ca = group(a), cb = group(b), cc = group(c);
    unordered_map<int, long long> multiples;
    for (int p = 1; (long long)p * p <= k; p++) {
        if (k % p) continue;
        for (int h : {p, k / p}) {
            long long sum = 0;
            for (auto& [g, m] : cc)
                if (g % h == 0) sum += m;
            multiples[h] = sum;
        }
    }
    long long total = 0;
    for (auto& [g1, m1] : ca) {
        for (auto& [g2, m2] : cb) {
            int have = g1 * __gcd(g2, k / g1);
            total += (int)((int)m1 * (int)m2) * multiples[k / have];  // viz: pair
        }
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> a(n), b(n), c(n);
    for (int& x : a) cin >> x;
    for (int& x : b) cin >> x;
    for (int& x : c) cin >> x;
    cout << countChoices(n, k, a, b, c) << '\n';
    return 0;
}
