#include <bits/stdc++.h>
using namespace std;

// Return the number of good stretches.
long long countStretches(const string& s, const string& t) {
    int n = s.size(), m = t.size();
    vector<int> z, y;
    for (int i = 0; i < n; i++) if (s[i] == '0') z.push_back(i);
    for (int i = 0; i < m; i++) if (t[i] == '0') y.push_back(i);
    int k = y.size(), c = z.size();
    long long total = 0;
    if (k == 0) {
        int run = 0;
        for (char ch : s) {
            run = ch == '1' ? run + 1 : 0;
            if (run >= m) total++;
        }
        return total;
    }
    vector<int> want, fail(k, 0), good;
    for (int i = 0; i + 1 < k; i++) want.push_back((y[i + 1] - y[i]) & 1);
    int w = want.size();
    for (int i = 1, q = 0; i < w; i++) {
        while (q && want[i] != want[q]) q = fail[q - 1];
        if (want[i] == want[q]) q++;
        fail[i] = q;
    }
    for (int i = 0, q = 0; w && i + 1 < c; i++) {
        int bit = (z[i + 1] - z[i]) & 1;
        while (q && (q == w || want[q] != bit)) q = fail[q - 1];
        if (want[q] == bit) q++;
        if (q == w) good.push_back(i - k + 2);
    }
    if (k == 1) for (int j = 0; j < c; j++) good.push_back(j);
    for (int j : good) {
        int before = j > 0 ? z[j - 1] : -1;
        int after = j + k < c ? z[j + k] : n;
        int low = max(before + 1, z[j + k - 1] - m + 1);
        int high = min(z[j], after - m);
        int first = low + ((low - z[j] + y[0]) & 1);
        if (first <= high) total += (high - first) / 2 + 1;  // viz: match
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string s, t;
    cin >> s >> t;
    cout << countStretches(s, t) << '\n';
    return 0;
}
