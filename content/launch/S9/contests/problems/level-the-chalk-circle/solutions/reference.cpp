#include <bits/stdc++.h>
using namespace std;

int fewestAdded(int n, const vector<long long>& a) {
    long long total = 0;
    for (long long x : a) total += x;
    if (total % n) return n - total % n;
    long long goal = total / n, weighted = 0;
    for (int i = 1; i <= n; i++) {
        weighted = (weighted + i * ((a[i - 1] - goal) % n)) % n;  // viz: add
    }
    return weighted == 0 ? 0 : n;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto& x : a) cin >> x;
    cout << fewestAdded(n, a) << '\n';
    return 0;
}
