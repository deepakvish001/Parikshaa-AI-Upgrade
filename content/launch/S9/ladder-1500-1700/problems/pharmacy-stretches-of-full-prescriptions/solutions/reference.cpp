#include <bits/stdc++.h>
using namespace std;

// Return the number of clean stretches.
long long countStretches(int n, int k, const vector<int>& w, const vector<int>& a) {
    map<array<long long, 8>, long long> seen;
    array<long long, 8> have{}, key{};
    seen[key] = 1;
    long long total = 0;
    for (int kind : a) {
        have[kind - 1]++;
        long long full = have[0] / w[0];
        for (int j = 0; j < k; j++) key[j] = have[j] - full * w[j];
        long long& times = seen[key];
        total += times;  // viz: look
        times++;
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> w(k), a(n);
    for (int& x : w) cin >> x;
    for (int& x : a) cin >> x;
    cout << countStretches(n, k, w, a) << '\n';
    return 0;
}
