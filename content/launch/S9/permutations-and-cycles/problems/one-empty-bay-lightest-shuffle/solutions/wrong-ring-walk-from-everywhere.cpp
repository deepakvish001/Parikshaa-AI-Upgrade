#include <bits/stdc++.h>
using namespace std;

// p[i] is the label (0 = empty shelf) and w[i] the weight, for i = 1..n.
long long leastEffort(int n, const vector<int>& p, const vector<int>& w) {
    vector<char> used(n + 1, 0), done(n + 1, 0);
    for (int i = 1; i <= n; i++) used[p[i]] = 1;
    int goal = 1;
    while (used[goal]) goal++;
    long long total = 0;
    int at = goal;
    done[at] = 1;
    while (p[at] != 0) {
        total += w[at];
        at = p[at];
        done[at] = 1;
    }
    for (int start = 1; start <= n; start++) {
        if (done[start] || p[start] == start) continue;
        int light = w[start], first = start;
        long long sum = w[start];
        for (at = p[start]; at != start; at = p[at]) {
            first = min(first, at);
            light = min(light, w[at]);
            sum += w[at];
        }
        if (first == start) total += sum + light;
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
