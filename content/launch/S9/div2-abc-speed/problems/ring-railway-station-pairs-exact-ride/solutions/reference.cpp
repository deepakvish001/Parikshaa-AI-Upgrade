#include <bits/stdc++.h>
using namespace std;

// gap[i] is the track after station i + 1. Return the number of pairs.
long long exactRidePairs(int n, long long d, const vector<int>& gap) {
    long long total = 0;
    vector<long long> places(n);
    for (int i = 0; i < n; i++) {
        places[i] = total;
        total += gap[i];
    }
    if (2 * d > total) return 0;
    long long pairs = 0;
    for (long long p : places) {
        if (binary_search(places.begin(), places.end(), (p + d) % total)) pairs++;  // viz: look
    }
    if (2 * d == total) pairs /= 2;
    return pairs;
}

int main() {
    int n;
    long long d;
    cin >> n >> d;
    vector<int> gap(n);
    for (int& x : gap) cin >> x;
    cout << exactRidePairs(n, d, gap) << "\n";
}
