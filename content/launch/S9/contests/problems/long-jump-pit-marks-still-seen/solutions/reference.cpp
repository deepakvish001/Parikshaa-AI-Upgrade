#include <bits/stdc++.h>
using namespace std;

// x[i] is the first cell of the mark of jump i. Return the visible cells of every jump.
vector<long long> visibleCells(int n, int w, const vector<int>& x) {
    vector<int> order(n), before(n, -1), after(n, -1);
    iota(order.begin(), order.end(), 0);
    sort(order.begin(), order.end(), [&](int a, int b) { return x[a] != x[b] ? x[a] < x[b] : a < b; });
    for (int k = 1; k < n; k++) {
        before[order[k]] = order[k - 1];
        after[order[k - 1]] = order[k];
    }
    vector<long long> answer(n);
    for (int i = 0; i < n; i++) {
        long long low = x[i], high = (long long)x[i] + w;
        int p = before[i], s = after[i];
        if (p >= 0) low = std::max(low, (long long)x[p] + w);
        if (s >= 0) high = std::min(high, (long long)x[s]);
        answer[i] = std::max(0LL, high - low);  // viz: look
        if (p >= 0) after[p] = s;
        if (s >= 0) before[s] = p;
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, w;
    cin >> n >> w;
    vector<int> x(n);
    for (int& v : x) cin >> v;
    vector<long long> answer = visibleCells(n, w, x);
    for (int i = 0; i < n; i++) cout << answer[i] << (i + 1 < n ? ' ' : '\n');
    return 0;
}
