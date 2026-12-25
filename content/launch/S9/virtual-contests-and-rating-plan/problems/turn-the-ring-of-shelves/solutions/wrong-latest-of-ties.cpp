#include <bits/stdc++.h>
using namespace std;

// d[i] is the door (1..n) of the parcel on shelf i+1. Return {total, s}.
pair<long long, int> bestTurn(int n, const vector<int>& d) {
    vector<int> cnt(n, 0), pre(2 * n + 1, 0);
    for (int i = 0; i < n; i++) cnt[((d[i] - 1 - i) % n + n) % n]++;
    for (int k = 0; k < 2 * n; k++) pre[k + 1] = pre[k] + cnt[k % n];
    int half = n / 2, far = (n + 1) / 2 + 1;
    long long total = 0;
    for (int x = 0; x < n; x++) total += 1LL * cnt[x] * min(x, n - x);
    long long best = total;
    int turn = 0;
    for (int s = 1; s < n; s++) {
        int p = s - 1;
        int cheaper = pre[p + half + 1] - pre[p + 1];
        int dearer = cnt[p];
        if (far < n) dearer += pre[p + n] - pre[p + far];
        total += dearer - cheaper;  // viz: turn
        if (total <= best) {
            best = total;
            turn = s;
        }
    }
    return {best, turn};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> d(n);
    for (int& x : d) cin >> x;
    auto [total, s] = bestTurn(n, d);
    cout << total << ' ' << s << '\n';
    return 0;
}
