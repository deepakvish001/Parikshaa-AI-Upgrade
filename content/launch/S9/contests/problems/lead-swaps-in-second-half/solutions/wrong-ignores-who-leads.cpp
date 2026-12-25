#include <bits/stdc++.h>
using namespace std;

long long maxSwaps(long long p, long long q, long long a, long long b) {
    long long u = a - p, v = b - p;
    long long odd = min(v, u + 1);  // viz: odd
    if (odd % 2 == 0) odd--;
    long long even = min(u, v + 1);  // viz: even
    if (even % 2 != 0) even--;
    return max({0LL, min(v, u + 1), min(u, v + 1)});
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        long long p, q, a, b;
        cin >> p >> q >> a >> b;
        cout << maxSwaps(p, q, a, b) << '\n';
    }
    return 0;
}
