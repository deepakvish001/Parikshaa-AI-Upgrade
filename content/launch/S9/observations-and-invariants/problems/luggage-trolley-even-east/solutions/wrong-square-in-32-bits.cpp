#include <bits/stdc++.h>
using namespace std;

// Return the mark after n seconds.
long long trolleyMark(long long x, long long n) {
    long long v = x + (x % 2 == 0 ? 4 : -4) * (n / 4);
    for (long long i = n - n % 4 + 1; i <= n; i++) {
        v = v % 2 == 0 ? v + (int)((unsigned)i * (unsigned)i) : v - (int)((unsigned)i * (unsigned)i);
    }
    return v;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        long long x, n;
        cin >> x >> n;
        cout << trolleyMark(x, n) << '\n';
    }
    return 0;
}
