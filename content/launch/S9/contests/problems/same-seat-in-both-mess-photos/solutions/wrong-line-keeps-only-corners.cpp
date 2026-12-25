#include <bits/stdc++.h>
using namespace std;

int sameSeats(int r, int c) {
    int a = r - 1, b = c - 1;
    while (b) {
        int rest = a % b;  // viz: step
        a = b;
        b = rest;
    }
    if (r == 1 || c == 1) return min(2, r * c);
    return a + 1;
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        int r, c;
        cin >> r >> c;
        cout << sameSeats(r, c) << '\n';
    }
    return 0;
}
