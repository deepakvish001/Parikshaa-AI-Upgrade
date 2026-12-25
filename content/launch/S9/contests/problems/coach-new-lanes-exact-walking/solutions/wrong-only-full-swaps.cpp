#include <bits/stdc++.h>
using namespace std;

// Return p[1..n] (as a 0-based vector), or an empty vector if impossible.
vector<int> newLanes(int n, long long s) {
    if (s % 2 || s > (long long)n * n / 2) return {};
    vector<int> p(n);
    for (int i = 0; i < n; i++) p[i] = i + 1;
    long long left = s / 2;
    for (int i = 0; left > 0; i++) {
        int step = n - 1 - 2 * i;
        if (left < step || step <= 0) return {};
        swap(p[i], p[i + step]);  // viz: swap
        left -= step;
    }
    return p;
}

int main() {
    int n;
    long long s;
    cin >> n >> s;
    vector<int> p = newLanes(n, s);
    if (p.empty()) cout << -1;
    for (int x : p) cout << x << ' ';
    cout << '\n';
    return 0;
}
