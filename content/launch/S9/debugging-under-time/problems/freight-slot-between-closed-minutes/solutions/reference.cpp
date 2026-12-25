#include <bits/stdc++.h>
using namespace std;

// blocks holds (s, e) pairs. Return {number of starts, earliest start or -1}.
pair<int, int> freightStarts(int n, int t, int d, vector<pair<int, int>> blocks) {
    sort(blocks.begin(), blocks.end());
    blocks.push_back({t + 1, t + 1});
    int freeAt = 1, total = 0, first = -1;
    for (auto& block : blocks) {
        int gap = block.first - freeAt;
        if (gap >= d) {  // viz: look
            total += gap - d + 1;
            if (first == -1) first = freeAt;
        }
        freeAt = max(freeAt, block.second + 1);
    }
    return {total, first};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, t, d;
    cin >> n >> t >> d;
    vector<pair<int, int>> blocks(n);
    for (auto& block : blocks) cin >> block.first >> block.second;
    auto [total, first] = freightStarts(n, t, d, blocks);
    cout << total << ' ' << first << '\n';
    return 0;
}
