#include <bits/stdc++.h>
using namespace std;

long long totalTime(int n, int m, const vector<int>& shown) {
    long long total = 0;
    int before = 0;
    for (int now : shown) {
        int lap = (now - before + 60) % 60;
        if (lap < m) lap += 60;
        total += lap;
        before = now;
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> shown(n);
    for (int& v : shown) cin >> v;
    cout << totalTime(n, m, shown) << '\n';
    return 0;
}
