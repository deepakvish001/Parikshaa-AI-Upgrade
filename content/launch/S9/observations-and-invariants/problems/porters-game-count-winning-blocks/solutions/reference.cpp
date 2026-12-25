#include <bits/stdc++.h>
using namespace std;

// Return the number of blocks on which the first player wins.
long long countWins(const vector<int>& a) {
    int par[2] = {0, 0};
    long long seen[2][2] = {{1, 0}, {1, 0}};
    long long wins = 0;
    for (int r = 1; r <= (int)a.size(); r++) {
        par[r % 2] ^= a[r - 1] % 2;
        int other = 1 - r % 2;
        long long match = seen[other][par[other] ^ 1];
        wins += match;  // viz: post
        seen[0][par[0]]++;
        seen[1][par[1]]++;
    }
    return wins;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    cout << countWins(a) << '\n';
    return 0;
}
