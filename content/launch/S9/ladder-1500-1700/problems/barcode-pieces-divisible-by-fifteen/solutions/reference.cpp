#include <bits/stdc++.h>
using namespace std;

long long countPieces(const string& s) {
    long long seen[3] = {1, 0, 0};
    int r = 0;
    long long total = 0;
    for (char ch : s) {
        r = (r + (ch - '0')) % 3;
        if (ch == '0' || ch == '5') total += seen[r];
        seen[r]++;  // viz: digit
    }
    return total;
}

int main() {
    string s;
    cin >> s;
    cout << countPieces(s) << '\n';
    return 0;
}
