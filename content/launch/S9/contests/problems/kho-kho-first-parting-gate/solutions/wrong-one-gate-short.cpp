#include <bits/stdc++.h>
using namespace std;

static long long walkGates(vector<int>& a, int lo, int hi, int gate) {
    if (hi - lo < 2 || gate == 29) return 0;
    int mid = lo;
    for (int i = lo; i < hi; i++)
        if (!((a[i] >> gate) & 1)) swap(a[i], a[mid++]);
    long long here = (long long)(mid - lo) * (hi - mid) * (1LL << gate);  // viz: part
    return here + walkGates(a, lo, mid, gate + 1) + walkGates(a, mid, hi, gate + 1);
}

long long splitScore(vector<int> codes) {
    return walkGates(codes, 0, (int)codes.size(), 0);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> codes(n);
    for (int& c : codes) cin >> c;
    cout << splitScore(codes) << '\n';
    return 0;
}
