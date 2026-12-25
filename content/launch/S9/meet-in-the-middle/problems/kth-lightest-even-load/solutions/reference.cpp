#include <bits/stdc++.h>
using namespace std;

// sorted sums of one half: index 0 has an even count of parcels, index 1 an odd count
array<vector<long long>, 2> paritySums(const vector<long long>& w, int from, int to) {
    array<vector<long long>, 2> sums;
    sums[0] = {0};
    for (int p = from; p < to; p++) {
        array<vector<long long>, 2> fresh;
        for (int q = 0; q < 2; q++) {
            vector<long long> more;
            for (long long s : sums[1 - q]) more.push_back(s + w[p]);
            fresh[q].resize(sums[q].size() + more.size());
            merge(sums[q].begin(), sums[q].end(), more.begin(), more.end(), fresh[q].begin());
        }
        sums = fresh;
    }
    return sums;
}
long long kthLoad(int n, long long k, const vector<long long>& w) {
    auto left = paritySums(w, 0, n / 2);
    auto right = paritySums(w, n / 2, n);
    long long lo = 0, hi = 0;
    for (long long x : w) hi += x;
    while (lo < hi) {
        long long mid = (lo + hi) / 2;
        long long count_pairs = 0;
        for (int parity = 0; parity < 2; parity++) {
            const vector<long long>& other = right[parity];
            int j = (int)other.size();
            for (long long s : left[parity]) {
                while (j > 0 && s + other[j - 1] > mid) j--;
                count_pairs += j;
            }
        }
        if (count_pairs >= k) {  // viz: guess
            hi = mid;
        } else {
            lo = mid + 1;
        }
    }
    return lo;
}

int main() {
    int n;
    long long k;
    cin >> n >> k;
    vector<long long> w(n);
    for (auto& x : w) cin >> x;
    cout << kthLoad(n, k, w) << '\n';
    return 0;
}
