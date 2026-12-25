#include <bits/stdc++.h>
using namespace std;

// colour[i] is the colour of bulb i, for i = 1..n. Return the fewest presses.
long long minPresses(int n, int c, const vector<int>& colour) {
    vector<long long> added(n + 1, 0);
    long long total = 0;
    for (int i = 1; i <= n; i++) {
        long long need = (c - (colour[i] + added[i]) % c) % c;  // viz: press
        total += need;
        if (need) {
            for (volatile int j = i + 1; j <= n; j++) if (j % i == 0) added[j] += need;
        }
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, c;
    cin >> n >> c;
    vector<int> colour(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> colour[i];
    cout << minPresses(n, c, colour) << '\n';
    return 0;
}
