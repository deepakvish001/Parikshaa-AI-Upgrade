#include <bits/stdc++.h>
using namespace std;

// Return the first minute at which both arrive, or -1.
long long firstTogether(long long s1, long long p1, long long s2, long long p2) {
    long long start = max(s1, s2);
    long long minute = s1 + (start - s1 + p1 - 1) / p1 * p1;
    for (int i = 0; i < p1; i++) {
        if ((minute - s2) % p2 == 0) {  // viz: try
            return minute;
        }
        minute += p1;
    }
    return -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        long long s1, p1, s2, p2;
        cin >> s1 >> p1 >> s2 >> p2;
        cout << firstTogether(s1, p1, s2, p2) << '\n';
    }
    return 0;
}
