#include <bits/stdc++.h>
using namespace std;

// h is the plan in order, r the reaches. Return how many heights each athlete clears.
vector<int> heightsCleared(int n, const vector<int>& h, int q, const vector<int>& r) {
    vector<int> tall(n), ask(q), answer(q);
    iota(tall.begin(), tall.end(), 0);
    iota(ask.begin(), ask.end(), 0);
    sort(tall.begin(), tall.end(), [&](int x, int y) { return h[x] > h[y]; });
    sort(ask.begin(), ask.end(), [&](int x, int y) { return r[x] > r[y]; });
    int none = n + 1;
    int a = none, b = none, c = none;
    int added = 0;
    for (int j : ask) {
        while (added < n && h[tall[added]] > r[j]) {
            int at = tall[added++] + 1;  // viz: add
            if (at < a) {
                c = b;
                b = a;
                a = at;
            } else if (at < b) {
                c = b;
                b = at;
            } else if (at < c) {
                c = at;
            }
        }
        answer[j] = c < none ? c - 3 : n - (a < none) - (b < none);  // viz: ask
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> h(n), r(q);
    for (int& x : h) cin >> x;
    for (int& x : r) cin >> x;
    vector<int> answer = heightsCleared(n, h, q, r);
    for (int i = 0; i < q; i++) cout << answer[i] << (i + 1 < q ? ' ' : '\n');
    return 0;
}
