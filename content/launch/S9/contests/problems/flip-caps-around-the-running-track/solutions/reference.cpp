#include <bits/stdc++.h>
using namespace std;

// a: the card numbers around the ring. Return the largest total.
long long bestScore(int n, int k, const vector<int>& a) {
    int g = __gcd(n, k);
    long long total = 0, lost[2] = {0, 0};
    for (int x : a) total += abs(x);
    for (int r = 0; r < g; r++) {
        int odd = 0, smallest = INT_MAX;
        for (int i = r; i < n; i += g) {
            if (a[i] < 0) odd ^= 1;
            smallest = min(smallest, abs(a[i]));
        }
        lost[1 - odd] += 2LL * smallest;  // viz: group
    }
    if ((k / g) % 2 == 0) return total - lost[0];
    return total - min(lost[0], lost[1]);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    cout << bestScore(n, k, a) << '\n';
    return 0;
}
