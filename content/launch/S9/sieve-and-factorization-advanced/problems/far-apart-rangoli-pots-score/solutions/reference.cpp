#include <bits/stdc++.h>
using namespace std;

// Return the largest gcd(a[i], a[j]) * (j - i) over pairs i < j.
long long bestScore(int n, const vector<int>& a) {
    int top = *max_element(a.begin(), a.end());
    vector<int> first(top + 1, n), last(top + 1, -1);
    for (int i = 0; i < n; i++) {
        if (first[a[i]] == n) first[a[i]] = i;
        last[a[i]] = i;
    }
    long long best = 0;
    for (int d = 1; d <= top; d++) {
        int low = n, high = -1;
        for (int m = d; m <= top; m += d) {
            if (first[m] < low) low = first[m];
            if (last[m] > high) high = last[m];
        }
        if ((long long)d * (high - low) > best) {  // viz: try
            best = (long long)d * (high - low);
        }
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int& v : a) cin >> v;
    cout << bestScore(n, a) << '\n';
    return 0;
}
