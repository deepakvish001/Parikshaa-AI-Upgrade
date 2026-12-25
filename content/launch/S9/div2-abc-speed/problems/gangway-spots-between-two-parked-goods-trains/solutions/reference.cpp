#include <bits/stdc++.h>
using namespace std;

// a and b hold the wagon lengths from the wall. Return {spots, longest walk}.
pair<long long, long long> gangwaySpots(int n, int m, const vector<int>& a, const vector<int>& b) {
    int i = 0, j = 0;
    long long left = a[0], right = b[0];
    long long spots = 0, longest = 0, last = 0;
    while (i < n - 1 && j < m - 1) {
        if (left < right) {
            left += a[++i];  // viz: upper
        } else if (right < left) {
            right += b[++j];  // viz: lower
        } else {
            spots++;
            longest = std::max(longest, left - last);  // viz: spot
            last = left;
            left += a[++i];
            right += b[++j];
        }
    }
    return {spots, longest};
}

int main() {
    int n, m;
    cin >> n >> m;
    vector<int> a(n), b(m);
    for (int& x : a) cin >> x;
    for (int& x : b) cin >> x;
    auto answer = gangwaySpots(n, m, a, b);
    cout << answer.first << " " << answer.second << "\n";
}
