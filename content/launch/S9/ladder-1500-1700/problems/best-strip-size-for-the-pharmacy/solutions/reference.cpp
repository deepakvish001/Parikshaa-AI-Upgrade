#include <bits/stdc++.h>
using namespace std;

pair<int, long long> bestStrip(int n, int h, const vector<int>& a) {
    int top = *max_element(a.begin(), a.end());
    vector<int> atLeast(top + 2, 0);
    for (int x : a) atLeast[x]++;
    for (int v = top; v > 0; v--) atLeast[v] += atLeast[v + 1];
    int bestSize = 0;
    long long bestCost = -1;
    for (int s = 1; s <= top; s++) {
        long long strips = 0;
        for (int v = 1; v <= top; v += s) strips += atLeast[v];
        long long cost = strips * (s + h);  // viz: size
        if (bestCost < 0 || cost < bestCost) {
            bestSize = s;
            bestCost = cost;
        }
    }
    return {bestSize, bestCost};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, h;
    cin >> n >> h;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    auto [size, cost] = bestStrip(n, h, a);
    cout << size << ' ' << cost << '\n';
    return 0;
}
