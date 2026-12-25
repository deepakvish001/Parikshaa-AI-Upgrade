#include <bits/stdc++.h>
using namespace std;

long long neighbourPairs(int n, const vector<int>& p) {
    vector<int> cycle(n, -1), step(n, 0), size;
    for (int first = 0; first < n; first++) {
        if (cycle[first] >= 0) continue;
        int at = first, length = 0;
        while (cycle[at] < 0) {
            cycle[at] = size.size();
            step[at] = length++;
            at = p[at] - 1;
        }
        size.push_back(length);
    }
    set<long long> classes;
    long long total = 0;
    for (int x = 0; x + 1 < n; x++) {
        int u = x, v = x + 1;
        if (cycle[u] > cycle[v]) swap(u, v);
        int a = cycle[u], b = cycle[v];
        long long d, pairs;
        if (a == b) {
            long long length = size[a];
            d = ((step[v] - step[u]) % length + length) % length;
            d = min(d, length - d);
            pairs = 2 * d == length ? length / 2 : length;
        } else {
            int g = __gcd(size[a], size[b]);
            d = ((step[v] - step[u]) % g + g) % g;
            pairs = (long long)(size[a] / g) * size[b];
        }
        long long key = (a * 100000LL + b) * 100000LL + d;
        if (classes.insert(key).second) total += pairs;  // viz: add
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> p(n);
    for (int& x : p) cin >> x;
    cout << neighbourPairs(n, p) << '\n';
    return 0;
}
