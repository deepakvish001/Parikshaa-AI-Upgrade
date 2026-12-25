#include <bits/stdc++.h>
using namespace std;

// Cut t into at most k groups; a group costs its sum minus its largest value.
long long busiestCounter(int n, int k, const vector<long long>& t) {
    long long sum = 0, biggest = 0;
    for (long long x : t) {
        sum += x;
        biggest = max(biggest, x);
    }
    long long low = 0, high = sum - biggest;
    while (low < high) {
        long long mid = (low + high) / 2;
        int groups = 1;
        long long total = 0, top = 0;
        for (long long x : t) {
            total += x;
            top = max(top, x);
            if (total - top > mid) {
                groups++;
                total = top = x;
            }
        }
        if (groups <= k) {  // viz: guess
            high = mid;
        } else {
            low = mid + 1;
        }
    }
    return low;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<long long> t(n);
    for (auto& x : t) cin >> x;
    cout << busiestCounter(n, k, t) << '\n';
    return 0;
}
