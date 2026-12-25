#include <bits/stdc++.h>
using namespace std;

long long countRoutes(int h, int w, const vector<vector<long long>>& g, long long B) {
    int steps = h + w - 2;
    int mid = steps / 2;
    vector<vector<long long>> front(h), back(h);
    front[0] = {g[0][0]};
    for (int d = 1; d <= mid; d++) {
        vector<vector<long long>> grown(h);
        for (int i = max(0, d - w + 1); i <= min(h - 1, d); i++) {
            for (long long c : front[i]) grown[i].push_back(c + g[i][d - i]);
            if (i > 0)
                for (long long c : front[i - 1]) grown[i].push_back(c + g[i][d - i]);
        }
        front = grown;  // viz: grow
    }
    back[h - 1] = {0};
    for (int d = steps - 1; d >= mid; d--) {
        vector<vector<long long>> grown(h);
        for (int i = max(0, d - w + 1); i <= min(h - 1, d); i++) {
            if (i + 1 < h)
                for (long long c : back[i + 1]) grown[i].push_back(c + g[i + 1][d - i]);
            if (d - i + 1 < w)
                for (long long c : back[i]) grown[i].push_back(c + g[i][d - i + 1]);
        }
        back = grown;
    }
    long long total = 0;
    for (int i = max(0, mid - w + 1); i <= min(h - 1, mid); i++) {
        sort(front[i].begin(), front[i].end());
        sort(back[i].begin(), back[i].end());
        int j = (int)back[i].size();
        for (long long c : front[i]) {
            while (j > 0 && c + back[i][j - 1] > B) j--;
            total += j;
        }
        long long here = total;  // viz: cell
        (void)here;
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int h, w;
    long long B;
    cin >> h >> w >> B;
    vector<vector<long long>> g(h, vector<long long>(w));
    for (auto& row : g)
        for (auto& x : row) cin >> x;
    cout << countRoutes(h, w, g, B) << '\n';
    return 0;
}
