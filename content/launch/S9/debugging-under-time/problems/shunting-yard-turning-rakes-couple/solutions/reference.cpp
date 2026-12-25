#include <bits/stdc++.h>
using namespace std;

// at[i] is the track of wagon i + 1; cmds[i] = {type, a, b}. Return the answers of type 3.
vector<int> runYard(int n, int k, const vector<int>& at, int q, const vector<array<int, 3>>& cmds) {
    vector<array<int, 2>> near(n + 1, {0, 0});
    vector<int> front(k + 1, 0), back(k + 1, 0);
    auto link = [&](int x, int y) { near[x][near[x][0] ? 1 : 0] = y; };
    for (int wagon = 1; wagon <= n; wagon++) {
        int t = at[wagon - 1];
        if (front[t]) {
            link(back[t], wagon);
            link(wagon, back[t]);
        } else {
            front[t] = wagon;
        }
        back[t] = wagon;
    }
    vector<int> answers;
    for (auto [kind, a, b] : cmds) {
        if (kind == 1) {
            if (!front[a]) continue;
            if (front[b]) {
                link(back[b], front[a]);  // viz: couple
                link(front[a], back[b]);
            } else {
                front[b] = front[a];
            }
            back[b] = back[a];
            front[a] = back[a] = 0;
        } else if (kind == 2) {
            swap(front[a], back[a]);  // viz: turn
        } else {
            int x = front[a];
            answers.push_back(x);  // viz: send
            if (!x) continue;
            int y = near[x][0] ? near[x][0] : near[x][1];
            if (y) near[y][near[y][0] == x ? 0 : 1] = 0;
            else back[a] = 0;
            front[a] = y;
        }
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k, q;
    cin >> n >> k >> q;
    vector<int> at(n);
    for (int& t : at) cin >> t;
    vector<array<int, 3>> cmds(q);
    for (auto& c : cmds) {
        cin >> c[0] >> c[1];
        c[2] = 0;
        if (c[0] == 1) cin >> c[2];
    }
    for (int x : runYard(n, k, at, q, cmds)) cout << x << '\n';
    return 0;
}
