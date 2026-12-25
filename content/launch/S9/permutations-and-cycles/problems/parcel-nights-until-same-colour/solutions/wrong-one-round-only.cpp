#include <bits/stdc++.h>
using namespace std;

// p[i] and c[i] are given for i = 1..n. Return the n answers.
vector<int> returnTimes(int n, const vector<int>& p, const vector<int>& c) {
    vector<int> answer(n, 0), seen(n + 1, 0), ring;
    vector<char> done(n + 1, 0);
    for (int start = 1; start <= n; start++) {
        if (done[start]) continue;
        ring.clear();
        for (int at = start; !done[at]; at = p[at]) {
            done[at] = 1;
            ring.push_back(at);
        }
        int size = ring.size();
        for (int s : ring) seen[c[s]] = -1;
        for (int i = size - 1; i >= 0; i--) {
            int shelf = ring[i % size];
            if (i < size) answer[shelf - 1] = seen[c[shelf]] < 0 ? size : seen[c[shelf]] - i;  // viz: gap
            seen[c[shelf]] = i;
        }
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> p(n + 1), c(n + 1);
    for (int i = 1; i <= n; i++) cin >> p[i];
    for (int i = 1; i <= n; i++) cin >> c[i];
    for (int x : returnTimes(n, p, c)) cout << x << ' ';
    cout << '\n';
    return 0;
}
