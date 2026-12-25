#include <bits/stdc++.h>
using namespace std;

// Return "TWO", "ONE" or "SAME".
string longerPath(long long a, long long b, long long c) {
    long long k = c - a - b;
    if (k < 0) return "TWO";
    unsigned long long left = 4ULL * a * b;
    unsigned long long right = (unsigned long long)k * k;
    if (left > right) return "TWO";
    if (left < right) return "ONE";
    return "SAME";
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    while (q--) {
        long long a, b, c;
        cin >> a >> b >> c;
        string word = longerPath(a, b, c);
        cout << word << '\n';  // viz: day
    }
    return 0;
}
