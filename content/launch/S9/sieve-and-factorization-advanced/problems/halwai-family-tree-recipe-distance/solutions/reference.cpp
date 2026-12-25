#include <bits/stdc++.h>
using namespace std;

// a[i], b[i] are the two recipes of pair i. Return q step counts.
vector<int> treeDistance(int q, const vector<int>& a, const vector<int>& b) {
    const int top = 1000000;
    vector<int> spf(top + 1, 0);
    for (int p = 2; p <= top; p++) {
        if (spf[p]) continue;
        for (int m = p; m <= top; m += p) {
            if (!spf[m]) spf[m] = p;
        }
    }
    vector<int> answers;
    for (int i = 0; i < q; i++) {
        vector<int> first, second;
        for (int x = a[i]; x > 1; x /= spf[x]) first.push_back(spf[x]);
        for (int x = b[i]; x > 1; x /= spf[x]) second.push_back(spf[x]);
        int n = first.size(), m = second.size(), same = 0;
        while (same < n && same < m && first[n - 1 - same] == second[m - 1 - same]) {
            same++;  // viz: share
        }
        answers.push_back(n + m - 2 * same);  // viz: pair
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    vector<int> a(q), b(q);
    for (int i = 0; i < q; i++) cin >> a[i] >> b[i];
    for (int steps : treeDistance(q, a, b)) cout << steps << '\n';
    return 0;
}
