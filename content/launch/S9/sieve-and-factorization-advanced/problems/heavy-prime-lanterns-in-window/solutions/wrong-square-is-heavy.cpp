#include <bits/stdc++.h>
using namespace std;

// Return the number of heavy x with L <= x <= R.
int heavyCount(long long L, long long R) {
    long long limit = 1;
    while ((limit + 1) * (limit + 1) <= R) limit++;
    int size = R - L + 1;
    vector<long long> rest(size), largest(size, 0);
    for (int i = 0; i < size; i++) rest[i] = L + i;
    vector<bool> composite(limit + 1, false);
    for (long long p = 2; p <= limit; p++) {
        if (composite[p]) continue;
        for (long long m = p * p; m <= limit; m += p) composite[m] = true;
        for (long long i = (p - L % p) % p; i < size; i += p) {
            largest[i] = p;  // viz: mark
            while (rest[i] % p == 0) rest[i] /= p;
        }
    }
    int total = 0;
    for (int i = 0; i < size; i++) {
        long long x = L + i;
        long long top = rest[i] > 1 ? rest[i] : largest[i];
        if (top > 0 && (top > x / top || top * top == x)) {  // viz: judge
            total++;
        }
    }
    return total;
}

int main() {
    long long L, R;
    cin >> L >> R;
    cout << heavyCount(L, R) << '\n';
    return 0;
}
