#include <bits/stdc++.h>
using namespace std;

long long minRaids(long long x, long long y, long long k) {
    long long a = x / k;
    long long b = y / k;
    return max({2 * a - 1, 2 * b, 0LL});
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        long long x, y, k;
        cin >> x >> y >> k;
        cout << minRaids(x, y, k) << '\n';
    }
    return 0;
}
