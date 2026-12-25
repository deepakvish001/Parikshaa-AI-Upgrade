#include <bits/stdc++.h>
using namespace std;

// a[i] is the number of rolls at counter i. Return the number of trips, or -1.
long long minTrips(const vector<long long>& a, long long k) {
    long long n = a.size(), total = 0, low = a[0], high = a[0];
    for (long long x : a) {
        total += x;
        low = std::min(low, x);
        high = std::max(high, x);
    }
    if (n == k) return low == high ? 0 : -1;
    long long first = std::max(high, (total - k * low + n - k - 1) / (n - k));
    for (long long last = first; last < first + 1; last++) {
        long long rest = (n * last - total) % k;  // viz: check
        if (rest == 0) return (n * last - total) / k;
    }
    return -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int n;
        long long k;
        cin >> n >> k;
        vector<long long> a(n);
        for (auto& x : a) cin >> x;
        cout << minTrips(a, k) << '\n';
    }
    return 0;
}
