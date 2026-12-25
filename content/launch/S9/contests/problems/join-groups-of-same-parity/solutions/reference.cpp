#include <bits/stdc++.h>
using namespace std;

string winner(const vector<int>& a) {
    int odd = 0;
    for (int x : a) odd += x % 2;
    int even = (int)a.size() - odd;
    int left = odd % 2;  // viz: odd
    if (even + odd / 2 > 0) {
        left += 1;  // viz: even
    }
    int moves = (int)a.size() - left;
    return moves % 2 == 1 ? "Aman" : "Meher";
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int n;
        cin >> n;
        vector<int> a(n);
        for (auto& x : a) cin >> x;
        cout << winner(a) << '\n';
    }
    return 0;
}
