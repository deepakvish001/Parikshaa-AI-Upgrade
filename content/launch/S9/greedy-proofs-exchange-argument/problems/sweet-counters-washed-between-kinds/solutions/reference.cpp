#include <bits/stdc++.h>
using namespace std;

int fewestCounters(int c, const vector<int>& s, const vector<int>& e, const vector<int>& g) {
    int n = s.size();
    vector<int> starts(n), ends(n);
    for (int i = 0; i < n; i++) starts[i] = ends[i] = i;
    sort(starts.begin(), starts.end(), [&](int a, int b) { return s[a] < s[b]; });
    sort(ends.begin(), ends.end(), [&](int a, int b) { return e[a] < e[b]; });
    vector<char> taken(n, 0);
    vector<vector<int>> recent(n + 1);
    int freed = 0, washed = 0, common = 0, counters = 0;
    for (int i : starts) {
        while (freed < n && e[ends[freed]] <= s[i]) {
            recent[g[ends[freed]]].push_back(freed);
            freed++;
        }
        while (washed < n && (long long)e[ends[washed]] + c <= s[i]) {
            if (!taken[washed]) common++;
            washed++;
        }
        vector<int>& own = recent[g[i]];
        if (!own.empty() && own.back() >= washed) {
            taken[own.back()] = 1;  // viz: own
            own.pop_back();
        } else if (common) {
            common--;  // viz: washed
        } else {
            counters++;  // viz: fresh
        }
    }
    return counters;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, c;
    cin >> n >> c;
    vector<int> s(n), e(n), g(n);
    for (int i = 0; i < n; i++) cin >> s[i] >> e[i] >> g[i];
    cout << fewestCounters(c, s, e, g) << '\n';
    return 0;
}
