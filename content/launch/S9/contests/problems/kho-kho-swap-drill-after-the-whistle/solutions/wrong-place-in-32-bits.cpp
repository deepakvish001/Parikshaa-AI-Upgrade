#include <bits/stdc++.h>
using namespace std;

// Return {place after t seconds, seconds stood still}.
pair<long long, long long> drillSpot(int n, int p, long long t) {
    long long start = p % 2 == 1 ? p - 1 : 2LL * n - p;
    long long end = start + t;
    int small = (int)start + (int)(t % (2LL * n));
    long long step = small % (2LL * n);
    long long place = step < n ? step + 1 : 2LL * n - step;  // viz: jump
    long long still = end / n - start / n;
    return {place, still};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    while (q--) {
        int p;
        long long t;
        cin >> p >> t;
        auto [place, still] = drillSpot(n, p, t);
        cout << place << ' ' << still << '\n';
    }
    return 0;
}
