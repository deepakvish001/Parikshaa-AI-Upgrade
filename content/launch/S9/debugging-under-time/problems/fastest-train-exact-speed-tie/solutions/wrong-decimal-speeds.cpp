#include <bits/stdc++.h>
using namespace std;

// Return {run number from 1, how many runs share its speed}.
pair<int, int> fastestTrain(int n, const vector<long long>& dist, const vector<long long>& secs) {
    int best = 0, same = 0;
    for (int i = 0; i < n; i++) {
        double left = (double)dist[i] / secs[i];
        double right = (double)dist[best] / secs[best];
        if (left > right) {  // viz: compare
            best = i;
            same = 1;
        } else if (left == right) {
            same++;
        }
    }
    return {best + 1, same};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> dist(n), secs(n);
    for (int i = 0; i < n; i++) cin >> dist[i] >> secs[i];
    auto [run, same] = fastestTrain(n, dist, secs);
    cout << run << ' ' << same << '\n';
    return 0;
}
