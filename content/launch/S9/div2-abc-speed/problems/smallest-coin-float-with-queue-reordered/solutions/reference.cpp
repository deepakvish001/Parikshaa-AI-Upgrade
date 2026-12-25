#include <bits/stdc++.h>
using namespace std;

// give[i] coins leave the drawer, then take[i] come in. Return the smallest start.
long long smallestFloat(int n, const vector<int>& give, const vector<int>& take) {
    vector<pair<int, int>> gain, loss;
    for (int i = 0; i < n; i++) {
        if (take[i] >= give[i]) gain.push_back({give[i], take[i]});
        else loss.push_back({take[i], give[i]});
    }
    sort(gain.begin(), gain.end());
    sort(loss.rbegin(), loss.rend());
    long long balance = 0, start = 0;
    for (auto& g : gain) {
        start = std::max(start, g.first - balance);  // viz: serve
        balance += g.second - g.first;
    }
    for (auto& l : loss) {
        start = std::max(start, l.second - balance);
        balance += l.first - l.second;
    }
    return start;
}

int main() {
    int n;
    cin >> n;
    vector<int> give(n), take(n);
    for (int i = 0; i < n; i++) cin >> give[i] >> take[i];
    cout << smallestFloat(n, give, take) << "\n";
}
