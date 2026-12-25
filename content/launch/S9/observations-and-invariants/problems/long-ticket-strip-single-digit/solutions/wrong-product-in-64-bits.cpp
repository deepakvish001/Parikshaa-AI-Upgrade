#include <bits/stdc++.h>
using namespace std;

// Return the single digit (1..9).
int stripDigit(long long L, long long R) {
    long long ends = (L % 9 + R % 9) % 9;
    long long many = (R - L + 1) % 9;
    long long total = (long long)((unsigned long long)(L + R) * (unsigned long long)(R - L + 1) / 2);
    int rest = (total % 9 + 9) % 9;
    return rest ? rest : 9;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        long long L, R;
        cin >> L >> R;
        cout << stripDigit(L, R) << '\n';  // viz: strip
    }
    return 0;
}
