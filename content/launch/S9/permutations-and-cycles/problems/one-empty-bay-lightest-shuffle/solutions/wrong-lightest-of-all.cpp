#include <bits/stdc++.h>
using namespace std;

// p[i] is the label (0 = empty shelf) and w[i] the weight, for i = 1..n.
long long leastEffort(int n, const vector<int>& p, const vector<int>& w) {
    vector<char> used(n + 1, 0), done(n + 1, 0);
    for (int i = 1; i <= n; i++) used[p[i]] = 1;
    int goal = 1;
    while (used[goal]) goal++;
    long long total = 0;
    int low = 1000000000;
    for (int i = 1; i <= n; i++)
        if (p[i] != 0 && p[i] != i) low = min(low, w[i]);
    int at = goal;
    done[at] = 1;
    while (p[at] != 0) {
        total += w[at];
        at = p[at];
        done[at] = 1;
    }
    for (int start = 1; start <= n; start++) {
        if (done[start] || p[start] == start) continue;
        int light = 1000000000;
        for (at = start; !done[at]; at = p[at]) {
            done[at] = 1;
            total += w[at];  // viz: carry
            light = min(light, w[at]);
        }
        total += low;  // viz: extra
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> p(n + 1), w(n + 1);
    for (int i = 1; i <= n; i++) cin >> p[i];
    for (int i = 1; i <= n; i++) cin >> w[i];
    cout << leastEffort(n, p, w) << '\n';
    return 0;
}
