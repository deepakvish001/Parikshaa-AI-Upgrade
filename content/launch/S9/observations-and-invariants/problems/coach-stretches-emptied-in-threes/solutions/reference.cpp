#include <bits/stdc++.h>
using namespace std;

// Return the number of stretches that can be made all zero.
long long countStretches(const vector<int>& a) {
    long long totals[3] = {0, 0, 0};
    map<pair<long long, long long>, long long> seen;
    seen[{0, 0}] = 1;
    long long answer = 0;
    for (size_t i = 0; i < a.size(); i++) {
        totals[i % 3] += a[i];
        pair<long long, long long> key = {totals[0] - totals[1], totals[1] - totals[2]};
        answer += seen[key];  // viz: coach
        seen[key]++;
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    cout << countStretches(a) << '\n';
    return 0;
}
