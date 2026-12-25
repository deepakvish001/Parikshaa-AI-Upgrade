#include <bits/stdc++.h>
using namespace std;

// Return the smallest number of carts.
int fewestCarts(int W, const vector<int>& w, const vector<int>& sealed) {
    vector<int> p, q;
    for (size_t i = 0; i < w.size(); i++) (sealed[i] ? q : p).push_back(w[i]);
    sort(p.begin(), p.end());
    sort(q.begin(), q.end());
    size_t pl = 0, ql = 0;
    int carts = 0;
    while (pl < p.size() || ql < q.size()) {
        carts++;
        if (ql < q.size() && (pl >= p.size() || q.back() >= p.back())) {
            int x = q.back(); q.pop_back();  // viz: sealed
            if (pl < p.size() && x + (long long)p[pl] <= W) pl++;
        } else {
            int x = p.back(); p.pop_back();  // viz: normal
            if (pl < p.size() && x + (long long)p[pl] <= W) pl++;
            else if (ql < q.size() && x + (long long)q[ql] <= W) ql++;
        }
    }
    return carts;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, W;
    cin >> n >> W;
    vector<int> w(n), sealed(n);
    for (auto& v : w) cin >> v;
    for (auto& v : sealed) cin >> v;
    cout << fewestCarts(W, w, sealed) << '\n';
    return 0;
}
