#include <bits/stdc++.h>
using namespace std;

// Command i is type[i] k[i]. Return the number of good stretches.
long long homeStretches(int n, int x, const vector<int>& type, const vector<int>& k) {
    map<pair<int, int>, long long> seen;
    seen[{0, 0}] = 1;
    int flip = 0;
    long long shift = 0;
    int total = 0;
    for (size_t i = 0; i < type.size(); i++) {
        if (type[i] == 1) {
            shift = (shift + k[i]) % n;
        } else {
            flip = 1 - flip;
            shift = (k[i] - shift + n) % n;
        }
        auto same = seen.find({flip, (int)shift});
        if (same != seen.end()) total += same->second;
        int need = (int)(((2LL * x - shift) % n + n) % n);
        auto other = seen.find({1 - flip, need});
        if (other != seen.end()) total += other->second;
        seen[{flip, (int)shift}]++;  // viz: prefix
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, x, q;
    cin >> n >> x >> q;
    vector<int> type(q), k(q);
    for (int i = 0; i < q; i++) cin >> type[i] >> k[i];
    cout << homeStretches(n, x, type, k) << '\n';
    return 0;
}
