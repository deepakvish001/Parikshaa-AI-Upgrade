#include <bits/stdc++.h>
using namespace std;

// the frame is [0, L]; piece i covers [l[i], r[i]]; a knot needs k shared length
int fewestPieces(int L, int k, const vector<int>& l, const vector<int>& r) {
    vector<pair<int, int>> pieces;
    for (size_t i = 0; i < l.size(); i++) pieces.push_back({l[i], r[i]});
    sort(pieces.begin(), pieces.end());
    size_t at = 0;
    int best = 0, reach = 0, used = 0;
    while (reach < L) {
        int limit = used ? reach - k : 0;
        while (at < pieces.size() && pieces[at].first <= limit) {
            best = std::max(best, pieces[at].second);  // viz: see
            at++;
        }
        if (best <= reach) return -1;
        reach = best, used++;  // viz: tie
    }
    return used;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, L, k;
    cin >> n >> L >> k;
    vector<int> l(n), r(n);
    for (int i = 0; i < n; i++) cin >> l[i] >> r[i];
    cout << fewestPieces(L, k, l, r) << '\n';
    return 0;
}
