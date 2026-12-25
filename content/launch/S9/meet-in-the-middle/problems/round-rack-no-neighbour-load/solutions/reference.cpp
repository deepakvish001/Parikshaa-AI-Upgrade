#include <bits/stdc++.h>
using namespace std;

// sorted sums of the valid sets of w[from..to); group = 2 * first taken + last taken
array<vector<long long>, 4> arcSums(const vector<long long>& w, int from, int to) {
    array<vector<long long>, 4> groups;
    groups[0] = {0};
    groups[3] = {w[from]};
    for (int p = from + 1; p < to; p++) {
        array<vector<long long>, 4> fresh;
        for (int first = 0; first < 2; first++) {
            const vector<long long>& off = groups[2 * first];
            const vector<long long>& on = groups[2 * first + 1];
            fresh[2 * first].resize(off.size() + on.size());
            merge(off.begin(), off.end(), on.begin(), on.end(), fresh[2 * first].begin());
            for (long long s : off) fresh[2 * first + 1].push_back(s + w[p]);
        }
        groups = fresh;
    }
    return groups;
}
long long bestLoad(int n, const vector<long long>& w, long long c) {
    int half = n / 2;
    auto left = arcSums(w, 0, half);
    auto right = arcSums(w, half, n);
    long long best = 0;
    for (int L = 0; L < 4; L++) {
        for (int R = 0; R < 4; R++) {
            if (((L & 1) && (R >> 1)) || ((R & 1) && (L >> 1))) {
                continue;  // viz: clash
            }
            int j = (int)right[R].size() - 1;
            for (long long s : left[L]) {
                while (j >= 0 && s + right[R][j] > c) j--;
                if (j < 0) break;
                best = max(best, s + right[R][j]);
            }
            long long after = best;  // viz: pair
            (void)after;
        }
    }
    return best;
}

int main() {
    int n;
    long long c;
    cin >> n >> c;
    vector<long long> w(n);
    for (auto& x : w) cin >> x;
    cout << bestLoad(n, w, c) << '\n';
    return 0;
}
