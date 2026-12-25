#include <bits/stdc++.h>
using namespace std;

// steps a and b, the shed is 0..W by 0..H. Return the number of reachable tiles in it.
long long countTiles(long long a, long long b, long long W, long long H) {
    long long g = a, rest = b;
    while (rest) {
        long long t = g % rest;  // viz: gcd
        g = rest;
        rest = t;
    }
    long long columns = W / g + 1;
    long long rows = H / g + 1;
    if ((a / g + b / g) % 2 == 1) return columns * rows;  // viz: all
    return (columns * rows + 1) / 2;  // viz: half
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        long long a, b, W, H;
        cin >> a >> b >> W >> H;
        cout << countTiles(a, b, W, H) << '\n';
    }
    return 0;
}
