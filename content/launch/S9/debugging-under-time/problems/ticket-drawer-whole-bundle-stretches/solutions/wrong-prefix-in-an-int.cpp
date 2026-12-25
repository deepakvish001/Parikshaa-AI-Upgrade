#include <bits/stdc++.h>
using namespace std;

// Count the stretches of length >= L whose sum is divisible by m.
long long bundleStretches(int n, int L, int m, const vector<int>& a) {
    vector<long long> rem(n + 1, 0);
    int sum = 0;
    for (int i = 0; i < n; i++) {
        sum += a[i];
        rem[i + 1] = (sum % m + m) % m;
    }
    map<long long, int> seen;
    long long total = 0;
    for (int j = L; j <= n; j++) {
        seen[rem[j - L]]++;
        total += seen[rem[j]];  // viz: end
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, L, m;
    cin >> n >> L >> m;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    cout << bundleStretches(n, L, m, a) << '\n';
    return 0;
}
