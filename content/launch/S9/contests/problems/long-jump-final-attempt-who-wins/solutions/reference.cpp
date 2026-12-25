#include <bits/stdc++.h>
using namespace std;

// Vectors are 0-based: athlete i has bib i + 1. Return the bibs that can still win, in order.
vector<int> canStillWin(int n, const vector<int>& b, const vector<int>& c, const vector<int>& m) {
    int lead = 0;
    for (int i = 1; i < n; i++)
        if (make_pair(b[i], c[i]) > make_pair(b[lead], c[lead])) lead = i;
    pair<int, int> top = {b[lead], c[lead]};
    vector<int> found;
    for (int i = 0; i < n; i++) {
        pair<int, int> now = {b[i], std::max(c[i], m[i])};
        if (m[i] >= b[i]) now = {m[i], b[i]};
        if (i == lead || now > top || (now == top && i < lead))  // viz: check
            found.push_back(i + 1);
    }
    return found;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> b(n), c(n), m(n);
    for (int i = 0; i < n; i++) cin >> b[i] >> c[i] >> m[i];
    vector<int> found = canStillWin(n, b, c, m);
    cout << found.size() << '\n';
    for (size_t i = 0; i < found.size(); i++) cout << found[i] << (i + 1 < found.size() ? ' ' : '\n');
    return 0;
}
