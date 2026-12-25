#include <bits/stdc++.h>
using namespace std;

// Return the largest number of diyas in a ladder.
int longestLadder(int n, const vector<int>& a) {
    int top = *max_element(a.begin(), a.end());
    vector<int> spf(top + 1, 0);
    for (int p = 2; (long long)p * p <= top; p++) {
        if (spf[p]) continue;
        for (int m = p * p; m <= top; m += p) if (!spf[m]) spf[m] = p;
    }
    vector<char> here(top + 1, 0);
    for (int x : a) here[x] = 1;
    vector<int> plain(top + 1, 0), skip(top + 1, 0);
    int best = 0;
    for (int x = 1; x <= top; x++) {
        if (!here[x]) continue;
        int primes[10], k = 0;
        for (int rest = x; rest > 1;) {
            int p = spf[rest] ? spf[rest] : rest;
            primes[k++] = p;
            while (rest % p == 0) rest /= p;
        }
        int one = 1, two = 1;
        for (int i = 0; i < k; i++) {
            int y = x / primes[i];
            if (plain[y] >= one) one = plain[y] + 1;
            if (skip[y] >= two) two = skip[y] + 1;
            for (int j = i; j < k; j++) {
                int q = primes[j];
                if (y % q == 0 && plain[y / q] >= two) two = plain[y / q] + 1;
            }
        }
        plain[x] = one;
        skip[x] = one > two ? one : two;  // viz: place
        if (skip[x] > best) best = skip[x];
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int& v : a) cin >> v;
    cout << longestLadder(n, a) << '\n';
    return 0;
}
