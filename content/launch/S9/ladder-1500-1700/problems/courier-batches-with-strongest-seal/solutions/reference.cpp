#include <bits/stdc++.h>
using namespace std;

// Return the largest AND of the k batch XORs.
int bestSeal(int n, int k, const vector<int>& a) {
    vector<int> prefix(n + 1, 0);
    for (int i = 0; i < n; i++) prefix[i + 1] = prefix[i] ^ a[i];
    int best = 0;
    for (int bit = 29; bit >= 0; bit--) {
        int want = best | (1 << bit);
        if ((prefix[n] & want) != (k % 2 ? want : 0)) continue;
        int need = want, cuts = 0;
        for (int i = 1; i < n; i++)
            if (cuts < k - 1 && (prefix[i] & want) == need) {
                cuts++;
                need ^= want;
            }
        if (cuts == k - 1) best = want;  // viz: check
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    cout << bestSeal(n, k, a) << '\n';
    return 0;
}
