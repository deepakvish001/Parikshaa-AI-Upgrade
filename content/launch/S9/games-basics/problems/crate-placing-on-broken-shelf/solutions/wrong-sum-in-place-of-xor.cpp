#include <bits/stdc++.h>
using namespace std;

// Return the leftmost winning start slot (from 1), or -1.
int firstCrate(const string& shelf, int k) {
    vector<pair<int, int>> gaps;
    int begin = 0, n = shelf.size(), longest = 0;
    for (int i = 0; i <= n; i++) {
        if (i == n || shelf[i] == '#') {
            if (i > begin) {
                gaps.push_back({begin, i - begin});
                longest = std::max(longest, i - begin);
            }
            begin = i + 1;
        }
    }
    vector<int> g(longest + 1, 0);
    for (int length = k; length <= longest; length++) {
        vector<char> seen(2 * n + 2, 0);
        int rest = length - k;
        for (int p = 0; p <= rest / 2; p++) {
            int v = g[p] ^ g[rest - p];
            if (v < (int) seen.size()) seen[v] = 1;  // viz: split
        }
        while (seen[g[length]]) g[length]++;
    }
    int total = 0;
    for (auto& [start, length] : gaps) total += g[length];
    for (auto& [start, length] : gaps)
        for (int p = 0; p + k <= length; p++)
            if ((total ^ g[length] ^ g[p] ^ g[length - k - p]) == 0) return start + p + 1;
    return -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    string shelf;
    cin >> n >> k >> shelf;
    cout << firstCrate(shelf, k) << '\n';
    return 0;
}
