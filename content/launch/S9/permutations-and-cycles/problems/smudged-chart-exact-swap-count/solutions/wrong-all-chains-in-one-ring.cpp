#include <bits/stdc++.h>
using namespace std;

// p[i] is given for i = 1..n (0 = smudged). Return 1 or 0 for each m.
vector<int> canFinish(int n, const vector<int>& p, const vector<int>& ms) {
    vector<char> used(n + 1, 0), done(n + 1, 0);
    int holes = 0;
    for (int i = 1; i <= n; i++) {
        used[p[i]] = 1;
        if (p[i] == 0) holes++;
    }
    for (int head = 1; head <= n; head++) {
        if (used[head]) continue;
        for (int at = head; at != 0; at = p[at]) done[at] = 1;
    }
    int closed = 0;
    for (int start = 1; start <= n; start++) {
        if (done[start]) continue;
        for (int at = start; !done[at]; at = p[at]) {
            done[at] = 1;  // viz: ring
        }
        closed++;
    }
    int least = n - closed - min(holes, 1);
    vector<int> answer;
    for (int m : ms) {
        bool ok = m >= least && (holes >= 2 || (m - least) % 2 == 0);
        answer.push_back(ok ? 1 : 0);  // viz: ask
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> p(n + 1), ms(q);
    for (int i = 1; i <= n; i++) cin >> p[i];
    for (auto& m : ms) cin >> m;
    for (int x : canFinish(n, p, ms)) cout << x << ' ';
    cout << '\n';
    return 0;
}
