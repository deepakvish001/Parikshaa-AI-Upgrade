#include <bits/stdc++.h>
using namespace std;

long long smallestBill(vector<long long> p, int k, int m, long long f) {
    sort(p.rbegin(), p.rend());
    int top = min((long long)p.size(), (long long)k + m);
    long long total = 0, saved = 0;
    for (long long x : p) total += x;
    vector<long long> change;
    for (int i = 0; i < top; i++) {
        saved += min(p[i], f);
        change.push_back(p[i] / 2 - min(p[i], f));  // viz: diff
    }
    sort(change.rbegin(), change.rend());
    int least = max(0, top - k), most = min(m, top);
    for (int i = 0; i < most; i++)
        if (i < least || change[i] > 0) saved += change[i];
    return total - saved;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k, m;
    long long f;
    cin >> n >> k >> m >> f;
    vector<long long> p(n);
    for (auto& x : p) cin >> x;
    cout << smallestBill(p, k, m, f) << '\n';
    return 0;
}
