#include <bits/stdc++.h>
using namespace std;

// a[0..n-1] are the orders. Return {box size, total cost}.
pair<int, long long> bestBox(int n, int c, const vector<int>& a) {
    int top = *max_element(a.begin(), a.end());
    vector<int> above(top + 1, 0);
    for (int v : a) above[v - 1]++;
    for (int x = top - 1; x >= 0; x--) above[x] += above[x + 1];
    long long best = LLONG_MAX;
    int pick = 0;
    for (int k = 1; k <= top; k++) {
        long long boxes = 0;
        for (int x = 0; x < top; x += k) boxes += above[x];
        long long cost = boxes * (c + k);  // viz: cost
        if (cost < best) {  // viz: keep
            best = cost;
            pick = k;
        }
    }
    return {pick, best};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, c;
    cin >> n >> c;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    auto [k, cost] = bestBox(n, c, a);
    cout << k << ' ' << cost << '\n';
    return 0;
}
