#include <bits/stdc++.h>
using namespace std;

// change i turns over the tile (r[i], c[i]). Return a string of 'Y' and 'N', one a change.
string cleanableAfter(int h, int w, const vector<int>& r, const vector<int>& c) {
    vector<int> row(h + 1, 0), col(w + 1, 0);
    int odd = 0;
    string out;
    for (size_t i = 0; i < r.size(); i++) {
        row[r[i]] ^= 1;
        odd += row[r[i]] ? 1 : -1;
        col[c[i]] ^= 1;
        odd += col[c[i]] ? 1 : -1;
        out += odd == 0 ? 'Y' : 'N';  // viz: mark
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int h, w, q;
    cin >> h >> w >> q;
    vector<int> r(q), c(q);
    for (int i = 0; i < q; i++) cin >> r[i] >> c[i];
    cout << cleanableAfter(h, w, r, c) << '\n';
    return 0;
}
