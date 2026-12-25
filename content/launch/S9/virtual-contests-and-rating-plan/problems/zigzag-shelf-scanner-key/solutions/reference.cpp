#include <bits/stdc++.h>
using namespace std;

// x[i] is the code of parcel i (0-based). Return {number of keys, smallest key}.
pair<int, int> goodKeys(int n, const vector<int>& x) {
    int fixedBits = 0, key = 0;
    for (int i = 0; i + 1 < n; i++) {
        int differ = x[i] ^ x[i + 1];
        if (differ == 0) return {0, -1};
        int bit = 31 - __builtin_clz(differ);  // viz: pair
        int want = ((x[i] >> bit) & 1) ^ (i & 1);
        if (((fixedBits >> bit) & 1) && ((key >> bit) & 1) != want) return {0, -1};
        fixedBits |= 1 << bit;
        key |= want << bit;  // viz: force
    }
    return {1 << (30 - __builtin_popcount(fixedBits)), key};
}

int main() {
    int n;
    cin >> n;
    vector<int> x(n);
    for (int& v : x) cin >> v;
    auto [ways, key] = goodKeys(n, x);
    cout << ways << ' ' << key << '\n';
    return 0;
}
