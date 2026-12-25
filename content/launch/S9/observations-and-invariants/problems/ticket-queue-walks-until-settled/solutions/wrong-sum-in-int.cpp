#include <bits/stdc++.h>
using namespace std;

// Return the number of walks until the queues never decrease from left to right.
long long countWalks(const vector<int>& a) {
    vector<pair<long long, long long>> st;
    for (int x : a) {
        long long total = x, size = 1;
        while (!st.empty() && (st.back().first + st.back().second - 1) / st.back().second > total / size) {  // viz: join
            total += st.back().first;
            size += st.back().second;
            st.pop_back();
        }
        st.push_back({total, size});  // viz: push
    }
    int walks = 0;
    long long pos = 0;
    for (auto [total, size] : st) {
        long long q = total / size, extra = total % size;
        walks += q * (size * (2 * pos + size + 1) / 2);
        walks += extra * (2 * (pos + size) - extra + 1) / 2;
        pos += size;
    }
    for (int i = 0; i < (int)a.size(); i++) walks -= (long long)(i + 1) * a[i];
    return walks;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    cout << countWalks(a) << '\n';
    return 0;
}
