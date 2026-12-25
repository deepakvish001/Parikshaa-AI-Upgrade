#include <bits/stdc++.h>
using namespace std;

// queries holds {n, last}. Return the answer for each query.
vector<int> bestBatch(const vector<int>& sizes, const vector<pair<int, int>>& queries) {
    vector<int> order = sizes;
    sort(order.begin(), order.end());
    int top = 0;
    for (auto& [n, last] : queries) top = std::max(top, n);
    vector<int> one(top + 1, 0), two(top + 1, 0);
    for (int x = 1; x <= top; x++) {
        for (int s : order) {
            if (s > x) break;
            int y = x - s;
            if (one[y] == 0 || (one[y] == s && two[y] == 0)) {
                if (one[x] == 0) one[x] = s;
                else { two[x] = s; break; }
            }
        }
    }
    vector<int> answer;
    for (auto& [n, last] : queries) {
        int pick = one[n] != last ? one[n] : two[n];
        answer.push_back(pick ? pick : -1);  // viz: ask
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m, q;
    cin >> m >> q;
    vector<int> sizes(m);
    for (int& s : sizes) cin >> s;
    vector<pair<int, int>> queries(q);
    for (auto& [n, last] : queries) cin >> n >> last;
    for (int x : bestBatch(sizes, queries)) cout << x << '\n';
    return 0;
}
