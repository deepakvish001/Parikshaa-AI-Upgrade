#include <bits/stdc++.h>
using namespace std;

// booking i holds a spot on [s[i], e[i]); c[i] = 1 cannot be refused
int fewestRefused(int k, const vector<int>& s, const vector<int>& e, const vector<int>& c) {
    int n = s.size();
    vector<int> order(n);
    iota(order.begin(), order.end(), 0);
    sort(order.begin(), order.end(), [&](int a, int b) { return s[a] < s[b]; });
    priority_queue<pair<int, int>, vector<pair<int, int>>, greater<pair<int, int>>> ends;
    priority_queue<pair<int, int>> optional;
    vector<char> gone(n, 0);
    int active = 0, refused = 0;
    for (int i : order) {
        while (!ends.empty() && ends.top().first <= s[i]) {
            if (!gone[ends.top().second]) active--;
            ends.pop();
        }
        ends.push({e[i], i});
        if (!c[i]) optional.push({e[i], i});
        active++;  // viz: book
        if (active > k) {
            if (optional.empty() || optional.top().first <= s[i]) return -1;
            gone[optional.top().second] = 1;
            optional.pop();
            active--, refused++;  // viz: refuse
        }
    }
    return refused;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> s(n), e(n), c(n);
    for (int i = 0; i < n; i++) cin >> s[i] >> e[i] >> c[i];
    cout << fewestRefused(k, s, e, c) << '\n';
    return 0;
}
