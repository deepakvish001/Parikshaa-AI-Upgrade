#include <bits/stdc++.h>
using namespace std;

// Return the largest total for exactly k drills.
long long bestTraining(const vector<int>& v, const vector<int>& d, int k) {
    int n = v.size();
    vector<pair<int, int>> a;
    for (int i = 0; i < n; i++) a.push_back({d[i], v[i]});
    sort(a.rbegin(), a.rend());
    vector<long long> best(k + 1, -1000000000000000000LL);
    best[0] = 0;
    int taken = 0;
    for (auto [drop, value] : a) {
        taken = min(k, taken + 1);  // viz: drill
        for (int j = taken; j > 0; j--) {
            long long score = best[j - 1] + value - (long long)drop * (j - 1);
            if (score > best[j]) best[j] = score;
        }
    }
    return best[k];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> v(n), d(n);
    for (int i = 0; i < n; i++) cin >> v[i] >> d[i];
    cout << bestTraining(v, d, k) << '\n';
    return 0;
}
