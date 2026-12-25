#include <bits/stdc++.h>
using namespace std;

// Return a string of n characters '0'/'1' with k ones and p neighbour pairs, or "-1".
string seatPlan(int n, int k, int p) {
    if (k == 0) return p == 0 ? string(n, '0') : "-1";
    if (p > k - 1 || k + (k - p - 1) > n) return "-1";
    string block(p + 1, '1');  // viz: block
    string singles;
    for (int i = 0; i < k - p - 1; i++) singles += "01";  // viz: singles
    string seats = block + singles;  // viz: join
    return seats + string(n - seats.size(), '0');  // viz: pad
}

int main() {
    int n, k, p;
    cin >> n >> k >> p;
    cout << seatPlan(n, k, p) << '\n';
    return 0;
}
