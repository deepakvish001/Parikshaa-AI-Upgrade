#include <bits/stdc++.h>
using namespace std;

// Return the sum of the k largest gcd(a[i], a[j]) over pairs i < j.
long long topSum(int n, long long k, const vector<int>& a) {
    int top = *max_element(a.begin(), a.end());
    vector<int> freq(top + 1, 0);
    for (int x : a) freq[x]++;
    vector<long long> exact(top + 1, 0);
    long long total = 0;
    for (int d = top; d >= 1; d--) {
        long long c = 0;
        for (int m = d; m <= top; m += d) c += freq[m];
        long long pairs = c * (c - 1) / 2;
        for (int m = 2 * d; m <= top; m += d) pairs -= exact[m];
        exact[d] = pairs;
        long long take = k < pairs ? k : pairs;
        total += take * d;  // viz: take
        k -= take;
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long k;
    cin >> n >> k;
    vector<int> a(n);
    for (int& v : a) cin >> v;
    cout << topSum(n, k, a) << '\n';
    return 0;
}
