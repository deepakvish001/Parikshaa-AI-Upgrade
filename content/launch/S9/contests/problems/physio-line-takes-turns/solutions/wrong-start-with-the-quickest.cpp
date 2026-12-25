#include <bits/stdc++.h>
using namespace std;

// Return the smallest sum of finishing minutes, or -1.
long long totalFinish(vector<int> a, vector<int> b) {
    if (a.size() > b.size() + 1 || b.size() > a.size() + 1) return -1;
    sort(a.begin(), a.end());
    sort(b.begin(), b.end());
    long long sa = 0, sb = 0;
    for (int x : a) sa += x;
    for (int x : b) sb += x;
    if (b.size() > a.size() || (b.size() == a.size() && b[0] < a[0])) swap(a, b);
    long long clock = 0, total = 0;
    for (size_t i = 0; i < a.size() + b.size(); i++) {
        int x = i % 2 == 0 ? a[i / 2] : b[i / 2];
        clock += x;
        total += clock;  // viz: treat
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> a(n), b(m);
    for (int& x : a) cin >> x;
    for (int& x : b) cin >> x;
    cout << totalFinish(a, b) << '\n';
    return 0;
}
