#include <bits/stdc++.h>
using namespace std;

// Return {number of picks, then the final balances}.
vector<long long> settle(const vector<int>& balance) {
    int n = balance.size();
    vector<long long> total(n + 1, 0);
    for (int i = 0; i < n; i++) total[i + 1] = total[i] + balance[i];
    vector<long long> order = total;
    sort(order.begin(), order.end());
    int size = n + 1;
    vector<int> tree(size + 1, 0);
    long long picks = 0;
    for (int seen = 0; seen < size; seen++) {
        int r = lower_bound(order.begin(), order.end(), total[seen]) - order.begin() + 1;
        int below = 0;
        for (int i = r - 1; i > 0; i &= i - 1) below += tree[i];
        picks += seen - below;  // viz: total
        for (int i = r; i <= size; i += i & -i) tree[i]++;
    }
    vector<long long> out;
    out.push_back(picks);
    for (int i = 0; i < n; i++) out.push_back(order[i + 1] - order[i]);
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> balance(n);
    for (int& x : balance) cin >> x;
    for (long long v : settle(balance)) cout << v << ' ';
    cout << '\n';
    return 0;
}
