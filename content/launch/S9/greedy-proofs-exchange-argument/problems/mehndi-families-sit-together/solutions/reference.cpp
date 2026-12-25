#include <bits/stdc++.h>
using namespace std;

// guest i: family f[i], minutes t[i], points per minute w[i]. Return the smallest total.
long long leastGrumble(const vector<int>& f, const vector<int>& t, const vector<int>& w) {
    int n = f.size();
    vector<vector<int>> family(n + 1);
    for (int i = 0; i < n; i++) family[f[i]].push_back(i);
    vector<long long> minutes(n + 1, 0), points(n + 1, 0);
    vector<int> blocks;
    for (int g = 1; g <= n; g++) {
        if (family[g].empty()) continue;
        sort(family[g].begin(), family[g].end(), [&](int a, int b) { return t[a] * w[b] < t[b] * w[a]; });
        for (int i : family[g]) minutes[g] += t[i], points[g] += w[i];
        blocks.push_back(g);
    }
    sort(blocks.begin(), blocks.end(), [&](int a, int b) { return minutes[a] * points[b] < minutes[b] * points[a]; });
    long long now = 0, total = 0;
    for (int g : blocks) {
        for (int i : family[g]) {  // viz: family
            now += t[i];
            total += w[i] * now;  // viz: guest
        }
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> f(n), t(n), w(n);
    for (int i = 0; i < n; i++) cin >> f[i] >> t[i] >> w[i];
    cout << leastGrumble(f, t, w) << '\n';
    return 0;
}
