#include <bits/stdc++.h>
using namespace std;

long long fairTrios(int n, const vector<int>& l, const vector<int>& r) {
    vector<int> starts(l), ends(r);
    sort(starts.begin(), starts.end());
    sort(ends.begin(), ends.end());
    long long mixed = 0;
    for (int i = 0; i < n; i++) {
        long long before = lower_bound(ends.begin(), ends.end(), l[i]) - ends.begin();
        long long after = starts.end() - upper_bound(starts.begin(), starts.end(), r[i]);
        long long d = n - 1 - before - after;
        mixed += d * (n - 1 - d);  // viz: driver
    }
    return (long long)(n * (n - 1) * (n - 2)) / 6 - mixed / 2;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> l(n), r(n);
    for (int i = 0; i < n; i++) cin >> l[i] >> r[i];
    cout << fairTrios(n, l, r) << '\n';
    return 0;
}
