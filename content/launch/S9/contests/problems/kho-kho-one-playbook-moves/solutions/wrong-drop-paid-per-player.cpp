#include <bits/stdc++.h>
using namespace std;

int minEffort(const vector<int>& moves, int p) {
    int n = moves.size(), total = 0;
    for (int b = 0; b < 30; b++) {
        int c = 0;
        for (int x : moves) c += (x >> b) & 1;
        if (c > 0) total += (int)min((long long)(n - c), (long long)p * c);  // viz: move
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, p;
    cin >> n >> p;
    vector<int> moves(n);
    for (int& x : moves) cin >> x;
    cout << minEffort(moves, p) << '\n';
    return 0;
}
