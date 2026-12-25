#include <bits/stdc++.h>
using namespace std;

vector<long long> subsetSums(const vector<int>& d, int from, int to) {
    vector<long long> sums = {0};
    for (int p = from; p < to; p++) {
        vector<long long> more, merged(sums.size() * 2);
        for (long long s : sums) more.push_back(s + d[p]);
        merge(sums.begin(), sums.end(), more.begin(), more.end(), merged.begin());
        sums.swap(merged);
    }
    return sums;
}
long long countPlans(int n, long long X, long long Y, const vector<int>& d) {
    long long whole = 0;
    for (int x : d) whole += x;
    vector<long long> left = subsetSums(d, 0, n / 2);
    vector<long long> right = subsetSums(d, n / 2, n);
    long long ways[2] = {0, 0};
    long long targets[2] = {X + Y, X - Y};
    for (int k = 0; k < 2; k++) {
        long long target = targets[k];
        if (llabs(target) <= whole && (whole + target) % 2 == 0) {
            long long need = (whole + target) / 2;
            for (long long s : left) {
                auto range = equal_range(right.begin(), right.end(), need - s);
                ways[k] += range.second - range.first;  // viz: look
            }
        }
        long long done = ways[k];  // viz: axis
        (void)done;
    }
    return (int)ways[0] * (int)ways[1];
}

int main() {
    int n;
    long long X, Y;
    cin >> n >> X >> Y;
    vector<int> d(n);
    for (auto& x : d) cin >> x;
    cout << countPlans(n, X, Y, d) << '\n';
    return 0;
}
