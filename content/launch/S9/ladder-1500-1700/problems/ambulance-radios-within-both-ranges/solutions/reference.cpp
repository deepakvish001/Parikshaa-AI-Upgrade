#include <bits/stdc++.h>
using namespace std;

// Return the number of linked pairs.
long long countLinks(int n, const vector<int>& c, const vector<int>& s) {
    vector<int> order(n), below(1 << 21, 0);
    iota(order.begin(), order.end(), 0);
    sort(order.begin(), order.end(), [&](int x, int y) { return s[x] > s[y]; });
    long long total = 0;
    for (int i : order) {
        int code = c[i], limit = s[i], node = 1;
        for (int bit = 19; bit >= 0; bit--) {
            int mine = code >> bit & 1;
            if (limit >> bit & 1) {
                total += below[2 * node + mine];
                node = 2 * node + (mine ^ 1);
            } else {
                node = 2 * node + mine;
            }
        }
        total += below[node];  // viz: count
        for (node = (1 << 20) | code; node; node >>= 1) below[node]++;
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> c(n), s(n);
    for (int& x : c) cin >> x;
    for (int& x : s) cin >> x;
    cout << countLinks(n, c, s) << '\n';
    return 0;
}
