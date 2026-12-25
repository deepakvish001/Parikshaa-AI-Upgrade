#include <bits/stdc++.h>
using namespace std;

// Return the winning first take, or 0 if there is none.
long long bestTake(long long n, long long k) {
    return (long long) fmod((double) n - 1, (double) k + 1);  // viz: pile
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        long long n, k;
        cin >> n >> k;
        cout << bestTake(n, k) << '\n';
    }
    return 0;
}
