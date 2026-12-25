#include <bits/stdc++.h>
using namespace std;

// a: the starting codes. Return the codes after t seconds.
vector<int> afterSeconds(int n, long long t, const vector<int>& a) {
    t &= 2147483647;
    int size = 2 * n + 2;
    vector<int> ring(size, 0), after(size, 0);
    for (int i = 0; i < n; i++) ring[i + 1] = ring[size - 1 - i] = a[i];
    int jump = 1;
    while (t > 0) {
        if (t & 1) {
            for (int i = 0; i < size; i++) after[i] = ring[(i - jump + size) % size] ^ ring[(i + jump) % size];
            ring.swap(after);
        }
        t >>= 1, jump = jump * 2 % size;  // viz: bit
    }
    return vector<int>(ring.begin() + 1, ring.begin() + n + 1);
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
