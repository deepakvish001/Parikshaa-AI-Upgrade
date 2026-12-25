#include <bits/stdc++.h>
using namespace std;

// ops[i] = {type, r}. Return the answers of types 4 and 5 in order.
vector<long long> cloakRoom(int m, int q, const vector<pair<int, int>>& ops) {
    vector<int> own(m + 1, 0), stamp(m + 1, 0);
    int checks = 0;
    long long groups = 0, singles = 0;
    vector<long long> answers;
    for (auto [kind, r] : ops) {
        if (kind == 1) {
            if (stamp[r] != checks) {
                stamp[r] = checks;
                own[r] = 0;
            }
            own[r]++;
            singles++;  // viz: put
        } else if (kind == 2) {
            groups++;  // viz: group
        } else if (kind == 3) {
            checks++;
            groups = 0;
            singles = 0;
        } else if (kind == 4) {
            long long mine = stamp[r] == checks ? own[r] : 0;
            answers.push_back(mine + groups);  // viz: ask
        } else {
            int total = (int)singles + (int)groups * m;
            answers.push_back(total);
        }
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m, q;
    cin >> m >> q;
    vector<pair<int, int>> ops(q);
    for (auto& op : ops) {
        cin >> op.first;
        op.second = 0;
        if (op.first == 1 || op.first == 4) cin >> op.second;
    }
    for (long long x : cloakRoom(m, q, ops)) cout << x << '\n';
    return 0;
}
