#include <bits/stdc++.h>
using namespace std;

// every set of the items as one number: weight * 64 + how many items, in sorted order
vector<long long> sortedKeys(const vector<long long>& items) {
    vector<long long> keys = {0};
    for (long long x : items) {
        vector<long long> more(keys.size()), merged(keys.size() * 2);
        for (size_t i = 0; i < keys.size(); i++) more[i] = keys[i] + x * 64 + 1;
        merge(keys.begin(), keys.end(), more.begin(), more.end(), merged.begin());
        keys.swap(merged);
    }
    return keys;
}
int fewestParcels(int n, const vector<long long>& w, long long t) {
    vector<long long> left = sortedKeys(vector<long long>(w.begin(), w.begin() + n / 2));
    vector<long long> right = sortedKeys(vector<long long>(w.begin() + n / 2, w.end()));
    int best = -1;
    size_t i = left.size();
    for (long long key : right) {
        long long need = (t - key / 64) * 64;
        while (i > 0 && left[i - 1] >= need) i--;  // viz: look
        if (i < left.size() && left[i] - need < 64) {
            int used = (int)(left[i] - need + key % 64);
            if (best < 0 || used < best) best = used;
        }
    }
    return best;
}

int main() {
    int n;
    long long t;
    cin >> n >> t;
    vector<long long> w(n);
    for (auto& x : w) cin >> x;
    cout << fewestParcels(n, w, t) << '\n';
    return 0;
}
