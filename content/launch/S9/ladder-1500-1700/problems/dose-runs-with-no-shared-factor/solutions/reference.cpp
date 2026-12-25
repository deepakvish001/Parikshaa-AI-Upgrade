#include <bits/stdc++.h>
using namespace std;

long long countRuns(int n, const vector<int>& a) {
    int limit = *max_element(a.begin(), a.end()) + 1;
    vector<int> spf(limit, 0), last(limit, -1);
    for (int p = 2; p < limit; p++)
        if (!spf[p])
            for (int m = p; m < limit; m += p)
                if (!spf[m]) spf[m] = p;
    int start = 0;
    long long total = 0;
    for (int i = 0; i < n; i++) {
        int x = a[i];
        while (x > 1) {
            int p = spf[x];
            while (x % p == 0) x /= p;
            if (last[p] >= start) start = last[p] + 1;
            last[p] = i;
        }
        total += i - start + 1;  // viz: run
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    cout << countRuns(n, a) << '\n';
    return 0;
}
