#include <bits/stdc++.h>
using namespace std;

// p[i] is the home of the parcel on shelf i, 1-indexed. Return the plans modulo 1000000007.
long long countPlans(int n, const vector<int>& p) {
    const long long MOD = 1000000007;
    vector<char> seen(n + 1, 0);
    vector<int> copies(n + 1, 0);
    for (int start = 1; start <= n; start++) {
        if (seen[start]) continue;
        int length = 0;
        for (int at = start; !seen[at]; at = p[at]) {
            seen[at] = 1;
            length++;
        }
        copies[length]++;  // viz: count
    }
    long long answer = 1;
    for (int length = 1; length <= n; length++) {
        long long before = 0, now = 1;
        for (int c = 1; c <= copies[length]; c++) {
            long long next_value = (now + (c - 1) * before) % MOD * length % MOD;
            before = now;
            now = next_value;
        }
        answer = answer * now % MOD;  // viz: mul
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> p(n + 1);
    for (int i = 1; i <= n; i++) cin >> p[i];
    cout << countPlans(n, p) << '\n';
    return 0;
}
