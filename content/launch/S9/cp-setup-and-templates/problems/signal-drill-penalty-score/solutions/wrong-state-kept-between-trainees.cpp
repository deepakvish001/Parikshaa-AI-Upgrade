#include <bits/stdc++.h>
using namespace std;

struct Attempt {
    int minute, drill;
    string result;
};

// Return {cleared, penalty} for one trainee.
pair<int, long long> drillScore(long long f, const vector<Attempt>& attempts) {
    static map<int, int> fails;
    static set<int> cleared;
    long long total = 0;
    for (auto& a : attempts) {
        if (!cleared.count(a.drill)) {  // viz: read
            if (a.result == "FAIL") {
                fails[a.drill]++;
            } else if (a.result == "PASS") {
                cleared.insert(a.drill);
                total += a.minute + f * fails[a.drill];
            }
        }
    }
    return {(int)cleared.size(), total};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int n;
        long long f;
        cin >> n >> f;
        vector<Attempt> attempts(n);
        for (auto& a : attempts) cin >> a.minute >> a.drill >> a.result;
        auto [solved, total] = drillScore(f, attempts);
        cout << solved << ' ' << total << '\n';
    }
    return 0;
}
