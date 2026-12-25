#include <bits/stdc++.h>
using namespace std;

// queries holds {l, r}, 1-based. Return a string of 'O' and 'E'.
string lastTokenParity(const vector<int>& a, const vector<pair<int, int>>& queries) {
    vector<int> odd(1, 0);
    for (int x : a) {
        odd.push_back((odd.back() + x) % 2);  // viz: add
    }
    string out;
    for (auto [l, r] : queries) out += (a[l - 1] + (l == r ? 0 : a[r - 1])) % 2 ? 'O' : 'E';
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    vector<pair<int, int>> queries(q);
    for (auto& p : queries) cin >> p.first >> p.second;
    cout << lastTokenParity(a, queries) << '\n';
    return 0;
}
