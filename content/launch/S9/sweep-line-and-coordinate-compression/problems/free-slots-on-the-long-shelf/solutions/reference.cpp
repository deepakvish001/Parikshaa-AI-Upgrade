#include <bits/stdc++.h>
using namespace std;

// parcels[i] = {l, r}, queries[j] = {a, b}. Return the answers.
vector<int> freeSlots(vector<pair<int, int>> parcels, const vector<pair<int, int>>& queries) {
    sort(parcels.begin(), parcels.end());
    vector<int> starts, ends, before;
    int total = 0;
    for (auto [l, r] : parcels) {
        if (!starts.empty() && l <= ends.back() + 1) {
            total += max(0, r - ends.back());
            ends.back() = max(ends.back(), r);  // viz: merge
        } else {
            starts.push_back(l);
            ends.push_back(r);
            before.push_back(total);
            total += r - l + 1;
        }
    }
    auto covered = [&](int x) {
        int i = upper_bound(starts.begin(), starts.end(), x) - starts.begin() - 1;
        if (i < 0) return 0;
        return before[i] + min(x, ends[i]) - starts[i] + 1;
    };
    vector<int> answers;
    for (auto [a, b] : queries) answers.push_back(b - a + 1 - (covered(b) - covered(a - 1)));  // viz: ask
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<pair<int, int>> parcels(n), queries(q);
    for (auto& p : parcels) cin >> p.first >> p.second;
    for (auto& p : queries) cin >> p.first >> p.second;
    for (int x : freeSlots(parcels, queries)) cout << x << '\n';
    return 0;
}
