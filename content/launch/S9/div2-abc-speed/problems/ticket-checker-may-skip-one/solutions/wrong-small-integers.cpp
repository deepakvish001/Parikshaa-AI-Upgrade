#include <bits/stdc++.h>
using namespace std;

// Return the fewest minutes to check all passengers except at most one.
long long fastestCheck(long long s, const vector<long long>& coach) {
    if (coach.size() == 1) return 0;
    long long low1 = LLONG_MAX, low2 = LLONG_MAX, high1 = LLONG_MIN, high2 = LLONG_MIN;
    for (long long x : coach) {
        if (x < low1) {
            low2 = low1;
            low1 = x;
        } else if (x < low2) {
            low2 = x;
        }
        if (x > high1) {
            high2 = high1;
            high1 = x;
        } else if (x > high2) {  // viz: seen
            high2 = x;
        }
    }
    auto walk = [&](long long left, long long right) {
        return (long long)(int)((unsigned)(right - left) + (unsigned)min(llabs(s - left), llabs(s - right)));
    };
    return min(walk(low2, high1), walk(low1, high2));
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m;
    long long s;
    cin >> m >> s;
    vector<long long> coach(m);
    for (auto& x : coach) cin >> x;
    cout << fastestCheck(s, coach) << '\n';
    return 0;
}
