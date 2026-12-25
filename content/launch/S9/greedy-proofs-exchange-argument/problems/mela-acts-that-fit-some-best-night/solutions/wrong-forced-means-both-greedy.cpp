#include <bits/stdc++.h>
using namespace std;

array<int, 3> bestProgrammes(const vector<int>& s, const vector<int>& e) {
    int n = s.size();
    vector<pair<int, int>> byEnd, byStart;
    for (int i = 0; i < n; i++) {
        byEnd.push_back({e[i], s[i]});
        byStart.push_back({-s[i], e[i]});
    }
    sort(byEnd.begin(), byEnd.end());
    sort(byStart.begin(), byStart.end());
    vector<int> ends, starts;
    int last = -1;
    for (auto& act : byEnd)
        if (act.second >= last) {
            last = act.first;
            ends.push_back(last);
        }
    int first = INT_MAX;
    for (auto& act : byStart)
        if (act.second <= first) {
            first = -act.first;
            starts.push_back(-first);
        }
    int size = ends.size(), some = 0;
    vector<int> holders(size + 1, 0);
    for (int i = 0; i < n; i++) {
        int before = upper_bound(ends.begin(), ends.end(), s[i]) - ends.begin();
        int after = upper_bound(starts.begin(), starts.end(), -e[i]) - starts.begin();
        if (before + 1 + after == size) {
            some++;
            holders[before + 1]++;  // viz: fits
        }
    }
    int every = 0;
    set<pair<int, int>> acts;
    for (int i = 0; i < n; i++) acts.insert({s[i], e[i]});
    int k = 0;
    for (auto& act : byEnd) {
        if (k < size && act.first == ends[k] && -starts[size - 1 - k] == act.second) {
            every++;
            k++;
        } else if (k < size && act.first == ends[k]) {
            k++;
        }
    }
    return {size, some, every};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> s(n), e(n);
    for (int i = 0; i < n; i++) cin >> s[i] >> e[i];
    auto answer = bestProgrammes(s, e);
    cout << answer[0] << ' ' << answer[1] << ' ' << answer[2] << '\n';
    return 0;
}
