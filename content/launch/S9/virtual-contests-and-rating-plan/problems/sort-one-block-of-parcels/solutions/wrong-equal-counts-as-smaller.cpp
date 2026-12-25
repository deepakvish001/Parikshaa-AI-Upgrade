#include <bits/stdc++.h>
using namespace std;

// a[i] is the weight at place i (0-based). Return the number of different rows.
long long countRows(int n, const vector<int>& a) {
    vector<vector<int>> opens(n);
    vector<int> st;
    for (int i = 0; i < n; i++) {
        while (!st.empty() && a[st.back()] >= a[i]) {
            opens[i].push_back(st.back());
            st.pop_back();
        }
        st.push_back(i);
    }
    vector<int> tree(n + 1, 0), bigger;
    long long total = 1;
    for (int r = 0; r < n; r++) {
        for (int left : opens[r])
            for (int k = left + 1; k <= n; k += k & -k) tree[k]++;
        while (!bigger.empty() && a[bigger.back()] <= a[r]) bigger.pop_back();
        int found = 0;
        for (int k = bigger.empty() ? 0 : bigger.back() + 1; k > 0; k -= k & -k) found += tree[k];
        total += found;  // viz: count
        bigger.push_back(r);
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
    cout << countRows(n, a) << '\n';
    return 0;
}
