#include <bits/stdc++.h>
using namespace std;

long long upto(long long m, int want) {
    long long total = m / 3;
    for (long long q = m - m % 3; q < m; q++) {
        int p = (int)q;
        long long digits = 0;
        while (p) {
            digits += p % 3, p /= 3;  // viz: digit
        }
        total += ((digits % 3) + 3) % 3 == want;
    }
    return total;
}
// c is 'R', 'G' or 'B'. Return how many of coaches L..R have colour c.
long long coachCount(long long L, long long R, char c) {
    int want = c == 'R' ? 0 : c == 'G' ? 1 : 2;
    return upto(R, want) - upto(L - 1, want);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        long long L, R;
        char c;
        cin >> L >> R >> c;
        cout << coachCount(L, R, c) << '\n';
    }
    return 0;
}
