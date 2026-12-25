#include <bits/stdc++.h>
using namespace std;

// Return a string with 'Y' or 'N' for every target.
string canStop(const vector<long long>& p, long long x, const vector<long long>& targets) {
    long long g = 0;
    for (long long post : p) g = std::gcd(g, llabs(post - p[0]));
    g *= 2;
    long long other = 2 * p[0] - x;
    string out;
    for (long long y : targets) {
        bool ok = g ? (y - x) % g == 0 || (y - other) % g == 0 : y == x || y == other;
        out += ok ? 'Y' : 'N';  // viz: ask
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    long long x;
    cin >> n >> q >> x;
    vector<long long> p(n), targets(q);
    for (auto& v : p) cin >> v;
    for (auto& v : targets) cin >> v;
    cout << canStop(p, x, targets) << '\n';
    return 0;
}
