#include <bits/stdc++.h>
using namespace std;

// Students are x[0..n-1] in line order; flag[i] is 1 for a flag bearer. Return 2*T, or -1.
long long twiceShortestTime(int n, long long d, const vector<long long>& x, const vector<int>& flag) {
    long long walker = -(long long)1e18, fixed = -(long long)1e18;
    long long answer = 0;
    for (int i = 0; i < n; i++) {
        long long b = x[i] - (long long)i * d;
        if (flag[i] == 1) {
            if (fixed > b) return -1;
            if (walker > b) answer = max(answer, 2 * (walker - b));  // viz: bearer
            fixed = b;
        } else {
            if (walker > b) answer = max(answer, walker - b);
            if (fixed > b) answer = max(answer, 2 * (fixed - b));  // viz: walker
            walker = max(walker, b);
        }
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long d;
    cin >> n >> d;
    vector<long long> x(n);
    for (int i = 0; i < n; i++) cin >> x[i];
    string s;
    cin >> s;
    vector<int> flag(n);
    for (int i = 0; i < n; i++) flag[i] = s[i] - '0';
    cout << twiceShortestTime(n, d, x, flag) << '\n';
    return 0;
}
