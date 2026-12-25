#include <bits/stdc++.h>
using namespace std;

// a[i], b[i] are the bags of coach i now and wanted. Return the cost, or -1.
long long soloCarries(const vector<long long>& a, const vector<long long>& b) {
    long long n = a.size(), total = 0, shift = 0;
    unsigned raw = 0;
    for (long long i = 0; i < n; i++) {
        total += b[i] - a[i];
        raw += (unsigned)(i * (b[i] - a[i]));
    }
    shift = (((int)raw % n) + n) % n;
    if (total != 0) return -1;
    return std::min(shift, n - shift);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n), b(n);
    for (auto& v : a) cin >> v;
    for (auto& v : b) cin >> v;
    cout << soloCarries(a, b) << '\n';
    return 0;
}
