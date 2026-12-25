#include <bits/stdc++.h>
using namespace std;

// cracker i is at x[i] with reach r[i]. Return the smallest B.
long long extraPowder(int m, const vector<int>& x, const vector<int>& r) {
    int n = x.size();
    vector<int> order(n);
    iota(order.begin(), order.end(), 0);
    sort(order.begin(), order.end(), [&](int a, int b) { return x[a] < x[b]; });
    vector<long long> gaps;
    long long reach = (long long)x[order[0]] + r[order[0]];  // viz: first
    for (int k = 1; k < n; k++) {
        int i = order[k];
        if (x[i] > reach) gaps.push_back(x[i] - reach);
        reach = std::max(reach, (long long)x[i] + r[i]);  // viz: next
    }
    sort(gaps.rbegin(), gaps.rend());
    return (int)gaps.size() >= m ? gaps[m - 1] : 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> x(n), r(n);
    for (int i = 0; i < n; i++) cin >> x[i] >> r[i];
    cout << extraPowder(m, x, r) << '\n';
    return 0;
}
