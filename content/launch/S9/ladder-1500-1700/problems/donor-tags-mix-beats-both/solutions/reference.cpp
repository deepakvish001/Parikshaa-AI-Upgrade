#include <bits/stdc++.h>
using namespace std;

// Return the number of pairs whose XOR is larger than both tags.
long long countPairs(int n, const vector<int>& a) {
    long long top[32] = {0};
    for (int x : a) top[x ? 32 - __builtin_clz(x) : 0]++;
    long long total = 0;
    for (int x : a) {
        int len = x ? 32 - __builtin_clz(x) : 0;
        for (int l = 1; l < len; l++)
            if (!((x >> (l - 1)) & 1)) total += top[l];  // viz: add
    }
    return total;
}

int main() {
    int n;
    cin >> n;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    cout << countPairs(n, a) << '\n';
    return 0;
}
