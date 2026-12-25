#include <bits/stdc++.h>
using namespace std;

// a: the starting codes. Return the codes after t seconds.
vector<int> afterSeconds(int n, long long t, const vector<int>& a) {
    vector<int> ring = a, after(n, 0);
    for (long long jump = 1; t > 0; t >>= 1, jump *= 2) {
        if (!(t & 1)) continue;
        for (int i = 0; i < n; i++) after[i] = (i - jump >= 0 ? ring[i - jump] : 0) ^ (i + jump < n ? ring[i + jump] : 0);
        ring.swap(after);
    }
    return ring;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long t;
    cin >> n >> t;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    vector<int> codes = afterSeconds(n, t, a);
    for (int i = 0; i < n; i++) cout << codes[i] << (i + 1 < n ? ' ' : '\n');
    return 0;
}
