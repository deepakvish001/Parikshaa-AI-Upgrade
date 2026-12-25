#include <bits/stdc++.h>
using namespace std;

// Return the smallest whole speed that finishes by minute H, or -1.
long long minSpeed(long long H, const vector<long long>& d, const vector<long long>& p) {
    long long low = 1, high = 1000000001LL;
    while (low < high) {
        long long v = (low + high) / 2;
        long long t = 0;
        for (size_t i = 0; i < d.size(); i++) {
            t = (t + (d[i] + v - 1) / v + p[i] - 1) / p[i] * p[i];
            if (t > H) break;
        }
        if (t <= H) high = v;  // viz: check
        else low = v + 1;
    }
    return low <= 1000000000LL ? low : -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long H;
    cin >> n >> H;
    vector<long long> d(n), p(n);
    for (auto& x : d) cin >> x;
    for (auto& x : p) cin >> x;
    cout << minSpeed(H, d, p) << '\n';
    return 0;
}
