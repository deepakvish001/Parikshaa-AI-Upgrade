#include <bits/stdc++.h>
using namespace std;

int minSwaps(int n, const vector<int>& b, const vector<int>& c) {
    vector<char> done(n, 0);
    vector<int> closed(n + 1, 0);
    int cycles = 0, total = 0, most = 0;
    for (int start = 0; start < n; start++) {
        if (done[start]) continue;
        int size = 0;
        bool oneClub = true;
        for (int lane = start; !done[lane]; lane = b[lane] - 1) {
            done[lane] = 1;
            size++;
            if (c[lane] != c[start]) oneClub = false;
        }
        cycles++;
        if (size > 1 && oneClub) {
            total++;
            most = max(most, ++closed[c[start]]);  // viz: cycle
        }
    }
    if (total == 0) return n - cycles;
    if (*min_element(c.begin(), c.end()) == *max_element(c.begin(), c.end())) return -1;
    return n - cycles + 2 * max(most, (total + 1) / 2);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> b(n), c(n);
    for (int& v : b) cin >> v;
    for (int& v : c) cin >> v;
    cout << minSwaps(n, b, c) << '\n';
    return 0;
}
