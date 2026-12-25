#include <bits/stdc++.h>
using namespace std;

// a[i] parcels are on shelf i now, b[i] are wanted (0-based). Return the fewest steps.
long long minSteps(int n, int c, const vector<int>& a, const vector<int>& b) {
    int last = 0;
    for (int i = 0; i < n; i++)
        if (a[i] != b[i]) last = i;
    int total = 0; long long surplus = 0;
    for (int i = 0; i < last; i++) {
        surplus += a[i] - b[i];
        long long trips = max(1LL, (llabs(surplus) + c - 1) / c);  // viz: gap
        total += 2 * trips;
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, c;
    cin >> n >> c;
    vector<int> a(n), b(n);
    for (int& x : a) cin >> x;
    for (int& x : b) cin >> x;
    cout << minSteps(n, c, a, b) << '\n';
    return 0;
}
