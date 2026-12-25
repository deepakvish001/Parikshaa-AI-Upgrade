#include <bits/stdc++.h>
using namespace std;

// n wrestlers, k losses put one out, m bouts. Return the champion's losses or -1.
long long championLosses(long long n, long long k, long long m) {
    long long outLosses = (int)((n - 1) * k);  // viz: out
    long long lost = m - outLosses;  // viz: rest
    if (lost >= 0 && lost < k) return lost;  // viz: check
    return -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        long long n, k, m;
        cin >> n >> k >> m;
        cout << championLosses(n, k, m) << '\n';
    }
    return 0;
}
