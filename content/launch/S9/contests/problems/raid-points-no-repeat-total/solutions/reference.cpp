#include <bits/stdc++.h>
using namespace std;

// Return n targets, or an empty vector when there is no sheet.
vector<long long> buildSheet(int n, long long k, long long s) {
    if (k == 1) return n == 1 && s == 1 ? vector<long long>{1} : vector<long long>{};
    long long low = n + n / 2, total = (long long)n * (k + 1);
    if (s < low || s > total - low) return {};
    bool mirrored = 2 * s > total;
    if (mirrored) s = total - s;
    vector<long long> sheet(n);
    for (int i = 0; i < n; i++) sheet[i] = 1 + i % 2;
    long long extra = s - low;
    for (int start = 1; start >= 0; start--)
        for (int i = start; i < n; i += 2) {
            long long add = min(extra, k - 2);
            sheet[i] += add;  // viz: raise
            extra -= add;
        }
    if (mirrored)
        for (long long& x : sheet) x = k + 1 - x;
    return sheet;
}

int main() {
    int n;
    long long k, s;
    cin >> n >> k >> s;
    vector<long long> sheet = buildSheet(n, k, s);
    if (sheet.empty()) cout << -1;
    for (size_t i = 0; i < sheet.size(); i++) cout << (i ? " " : "") << sheet[i];
    cout << '\n';
    return 0;
}
