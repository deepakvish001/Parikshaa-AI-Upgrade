#include <bits/stdc++.h>
using namespace std;

// mats[i] = {x1, y1, x2, y2}. Return {thickness, area}.
pair<int, long long> thickest(const vector<array<int, 4>>& mats) {
    vector<int> xs, ys;
    for (auto& m : mats) {
        xs.push_back(m[0]);
        xs.push_back(m[2]);
        ys.push_back(m[1]);
        ys.push_back(m[3]);
    }
    for (auto* v : {&xs, &ys}) {
        sort(v->begin(), v->end());
        v->erase(unique(v->begin(), v->end()), v->end());
    }
    auto at = [](const vector<int>& v, int x) { return int(lower_bound(v.begin(), v.end(), x) - v.begin()); };
    int w = xs.size(), h = ys.size();
    vector<vector<int>> diff(h, vector<int>(w, 0));
    for (auto [x1, y1, x2, y2] : mats) {
        int a = at(xs, x1), b = at(xs, x2), c = at(ys, y1), d = at(ys, y2);
        diff[c][a]++;
        diff[c][b]--;
        diff[d][a]--;
        diff[d][b]++;  // viz: mark
    }
    vector<int> row(w, 0);
    int best = 0;
    long long area = 0;
    for (int j = 0; j + 1 < h; j++) {
        int run = 0;
        for (int i = 0; i < w; i++) row[i] += run += diff[j][i];  // viz: row
        for (int i = 0; i + 1 < w; i++) {
            if (row[i] < best) continue;
            long long size = 1LL * (xs[i + 1] - xs[i]) * (ys[j + 1] - ys[j]);
            if (row[i] > best) {
                best = row[i];
                area = size;
            } else {
                area += size;
            }
        }
    }
    return {best, area};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<array<int, 4>> mats(n);
    for (auto& m : mats) cin >> m[0] >> m[1] >> m[2] >> m[3];
    auto [thick, area] = thickest(mats);
    cout << thick << ' ' << area << '\n';
    return 0;
}
