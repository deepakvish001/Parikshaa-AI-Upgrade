#include <bits/stdc++.h>
using namespace std;

static int common(int a, int b) {
    while (b) {
        int r = a % b;
        a = b;
        b = r;
    }
    return a;
}

int widestGap(int n, const vector<int>& t) {
    vector<int> diff(n), after(n + 1, 0);
    for (int i = 0; i < n; i++) diff[i] = abs(t[i] - t[0]);
    for (int i = n - 1; i > 0; i--) after[i] = common(after[i + 1], diff[i]);
    int first = 0;
    for (int i = 2; i < n; i++) first = common(first, abs(t[i] - t[1]));
    if (first == 0) return 0;
    int best = first, before = 0;
    for (int i = 1; i < n; i++) {
        int g = common(before, after[i + 1]);  // viz: skip
        if (g == 0) return 0;
        best = max(best, g);
        before = common(before, diff[i]);
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> t(n);
    for (int& x : t) cin >> x;
    cout << widestGap(n, t) << '\n';
    return 0;
}
