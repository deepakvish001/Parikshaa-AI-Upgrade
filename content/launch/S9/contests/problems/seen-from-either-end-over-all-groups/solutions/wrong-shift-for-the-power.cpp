#include <bits/stdc++.h>
using namespace std;

const long long MOD = 998244353;

int seenTotal(int n, const vector<int>& h) {
    int top = *max_element(h.begin(), h.end());
    vector<int> left(n), right(n), tree(top + 1);
    for (int side = 0; side < 2; side++) {
        fill(tree.begin(), tree.end(), 0);
        for (int seen = 0; seen < n; seen++) {
            int at = side == 0 ? seen : n - 1 - seen;
            int smaller = 0;
            for (int i = h[at] - 1; i > 0; i &= i - 1) smaller += tree[i];
            (side == 0 ? left : right)[at] = seen - smaller;
            for (int i = h[at]; i <= top; i += i & -i) tree[i]++;
        }
    }
    vector<long long> power(n, 1);
    for (int i = 1; i < n; i++) power[i] = (1LL << min(i, 62)) % MOD;
    long long total = 0;
    for (int i = 0; i < n; i++) {
        long long add = power[n - 1 - left[i]] + power[n - 1 - right[i]] - power[n - 1 - left[i] - right[i]];  // viz: add
        total = (total + add + MOD) % MOD;
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> h(n);
    for (int& x : h) cin >> x;
    cout << seenTotal(n, h) << '\n';
    return 0;
}
