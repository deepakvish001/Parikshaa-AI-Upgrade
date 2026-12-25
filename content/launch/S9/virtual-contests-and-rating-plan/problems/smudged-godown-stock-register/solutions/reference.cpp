#include <bits/stdc++.h>
using namespace std;

// seen[i] is the entry after scan i+1, or -1. Return the largest sum, or -1.
long long totalStock(int n, const vector<int>& seen) {
    vector<int> top(n + 1, 0);
    for (int i = 1; i <= n; i++) {
        int ceiling = top[i - 1] + 1;
        if (seen[i - 1] != -1) ceiling = min(ceiling, seen[i - 1]);
        top[i] = ceiling;  // viz: left
    }
    for (int i = n - 1; i > 0; i--) top[i] = min(top[i], top[i + 1] + 1);  // viz: right
    long long total = 0;
    for (int i = 1; i <= n; i++) {
        if (abs(top[i] - top[i - 1]) != 1) return -1;
        if (seen[i - 1] != -1 && seen[i - 1] != top[i]) return -1;
        total += top[i];
    }
    return total;
}

int main() {
    int n;
    cin >> n;
    vector<int> seen(n);
    for (int& x : seen) cin >> x;
    cout << totalStock(n, seen) << '\n';
    return 0;
}
