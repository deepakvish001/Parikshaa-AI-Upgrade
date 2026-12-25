#include <bits/stdc++.h>
using namespace std;

// Return the number of stretches whose product has at least k divisors.
long long countGrand(int n, long long k, const vector<int>& a) {
    int top = *max_element(a.begin(), a.end());
    vector<int> spf(top + 1, 0);
    for (int p = 2; (long long)p * p <= top; p++) {
        if (spf[p]) continue;
        for (int m = p * p; m <= top; m += p) if (!spf[m]) spf[m] = p;
    }
    vector<int> power(top + 1, 0);
    int divisors = 1;
    long long total = 0;
    int left = 0;
    auto change = [&](int x, int sign) {
        while (x > 1) {
            int p = spf[x] ? spf[x] : x, e = 0;
            while (x % p == 0) x /= p, e++;
            int old = power[p];
            divisors = divisors / (old + 1) * (old + sign * e + 1);
            power[p] = old + sign * e;
        }
    };
    for (int right = 0; right < n; right++) {
        change(a[right], 1);
        while (left <= right && divisors >= k) change(a[left++], -1);
        total += left;  // viz: add
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long k;
    cin >> n >> k;
    vector<int> a(n);
    for (int& v : a) cin >> v;
    cout << countGrand(n, k, a) << '\n';
    return 0;
}
