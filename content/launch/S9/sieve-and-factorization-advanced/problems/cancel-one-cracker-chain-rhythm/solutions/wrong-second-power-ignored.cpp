#include <bits/stdc++.h>
using namespace std;

// a[0..n-1] are the periods. Return {chain number from 1, T / T'}.
pair<int, int> dropOne(int n, const vector<int>& a) {
    int top = *max_element(a.begin(), a.end());
    vector<int> spf(top + 1, 0);
    for (int p = 2; p <= top; p++) {
        if (spf[p]) continue;
        for (int m = p; m <= top; m += p) {
            if (!spf[m]) spf[m] = p;
        }
    }
    vector<int> first(top + 1, 1), second(top + 1, 1);
    for (int x : a) {
        while (x > 1) {
            int p = spf[x], q = 1;
            while (x % p == 0) x /= p, q *= p;
            if (q >= first[p]) {
                second[p] = first[p];
                first[p] = q;
            } else if (q > second[p]) {
                second[p] = q;
            }
        }
    }
    int best = 0, pick = 0;
    for (int i = 0; i < n; i++) {
        int x = a[i], gain = 1;
        while (x > 1) {
            int p = spf[x], q = 1;
            while (x % p == 0) x /= p, q *= p;
            if (q == first[p]) {
                int others = 0;
                for (int v : a) others += (v % q == 0);
                if (others == 1) gain *= q;
            }
        }
        if (gain > best) {  // viz: chain
            best = gain;
            pick = i + 1;
        }
    }
    return {pick, best};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    auto [chain, value] = dropOne(n, a);
    cout << chain << ' ' << value << '\n';
    return 0;
}
