#include <bits/stdc++.h>
using namespace std;

// Return g and fill sizes, or return -1 when no split exists.
long long splitTokens(long long S, long long k, long long M, vector<long long>& sizes) {
    long long best = 0;
    for (long long d = 1; d * d <= S; d++) {
        if (S % d != 0) continue;
        for (long long g : {d, S / d})
            if (g > best && k <= S / g && S / g <= k * (M / g)) best = g;  // viz: try
    }
    if (best == 0) return -1;
    long long base = S / best / k, extra = S / best % k;
    for (long long i = 0; i < k; i++) sizes.push_back((base + (i < extra ? 1 : 0)) * best);
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long S, k, M;
    cin >> S >> k >> M;
    vector<long long> sizes;
    long long g = splitTokens(S, k, M, sizes);
    cout << g << '\n';
    if (g != -1) {
        for (long long x : sizes) cout << x << ' ';
        cout << '\n';
    }
    return 0;
}
