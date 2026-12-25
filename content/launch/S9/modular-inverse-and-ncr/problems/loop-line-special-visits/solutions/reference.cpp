#include <bits/stdc++.h>
using namespace std;

// Return how many t in [lo, hi] have (s + a*t) % m == x.
long long visits(long long m, long long a, long long s, long long x, long long lo, long long hi) {
    long long r0 = m, r1 = a, c0 = 0, c1 = 1;
    while (r1 != 0) {
        long long q = r0 / r1, r = r0 - q * r1, c = c0 - q * c1;
        r0 = r1;
        r1 = r;
        c0 = c1;
        c1 = c;
    }
    long long g = r0, need = (x - s + m) % m;
    if (need % g != 0) return 0;
    long long step = m / g;
    long long inverse = (c0 % step + step) % step;
    long long first = need / g * inverse % step;
    long long high = hi < first ? 0 : (hi - first) / step + 1;
    long long below = lo - 1 < first ? 0 : (lo - 1 - first) / step + 1;
    return high - below;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    while (q--) {
        long long m, a, s, x, lo, hi;
        cin >> m >> a >> s >> x >> lo >> hi;
        cout << visits(m, a, s, x, lo, hi) << '\n';  // viz: ask
    }
    return 0;
}
