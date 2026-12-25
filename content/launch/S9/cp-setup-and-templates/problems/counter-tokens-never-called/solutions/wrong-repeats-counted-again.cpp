#include <bits/stdc++.h>
using namespace std;

// Return {how many tokens were never called, the smallest of them or -1}.
pair<int, int> neverCalled(int n, const vector<int>& calls) {
    multiset<int> seen;
    for (int x : calls) {
        if (x >= 1 && x <= n) {  // viz: add
            seen.insert(x);
        }
    }
    int first = 1;
    while (seen.count(first)) {
        first++;  // viz: walk
    }
    return {n - (int)seen.size(), first <= n ? first : -1};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int n, m;
        cin >> n >> m;
        vector<int> calls(m);
        for (int& x : calls) cin >> x;
        auto [missing, first] = neverCalled(n, calls);
        cout << missing << ' ' << first << '\n';
    }
    return 0;
}
