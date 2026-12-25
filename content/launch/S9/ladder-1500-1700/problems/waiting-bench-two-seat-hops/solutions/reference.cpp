#include <bits/stdc++.h>
using namespace std;

long long fewestMoves(const string& s, const string& t) {
    long long total = 0;
    int n = s.size();
    for (int side = 0; side < 2; side++) {
        int j = side;
        for (int i = side; i < n; i += 2) {
            if (s[i] == '.') continue;
            while (j < n && t[j] == '.') j += 2;
            if (j >= n || s[i] != t[j]) return -1;
            total += abs(i - j) / 2;  // viz: pair
            j += 2;
        }
        while (j < n && t[j] == '.') j += 2;
        if (j < n) return -1;
    }
    return total;
}

int main() {
    string s, t;
    cin >> s >> t;
    cout << fewestMoves(s, t) << '\n';
    return 0;
}
