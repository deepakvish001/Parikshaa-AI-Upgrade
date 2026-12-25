#include <bits/stdc++.h>
using namespace std;

// Return {start, length} of the best run, or {-1, -1}.
pair<int, int> shortestRun(int n, int need, const vector<int>& a) {
    int have[20] = {0};
    int start = -1, length = n + 1, left = 0;
    auto works = [&]() {
        for (int b = 0; b < 20; b++)
            if ((need >> b & 1) && have[b] < 2) return false;
        return true;
    };
    for (int right = 0; right < n; right++) {
        for (int b = 0; b < 20; b++) have[b] += a[right] >> b & 1;
        while (works()) {  // viz: check
            if (right - left + 1 < length) {
                start = left + 1;
                length = right - left + 1;
            }
            for (int b = 0; b < 20; b++) have[b] -= a[left] >> b & 1;
            left++;
        }
    }
    if (start < 0) return {-1, -1};
    return {start, length};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, need;
    cin >> n >> need;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    auto [start, length] = shortestRun(n, need, a);
    cout << start << ' ' << length << '\n';
    return 0;
}
