#include <bits/stdc++.h>
using namespace std;

// p[i] and f[i] are given for i = 1..n. Return the n totals.
vector<long long> totalFees(int n, int k, const vector<int>& p, const vector<int>& f) {
    vector<long long> answer(n, 0), pre;
    vector<char> done(n + 1, 0);
    vector<int> ring;
    for (int start = 1; start <= n; start++) {
        if (done[start]) continue;
        ring.clear();
        for (int at = start; !done[at]; at = p[at]) {
            done[at] = 1;
            ring.push_back(at);
        }
        int size = ring.size();
        pre.assign(1, 0);
        for (int i = 0; i < 2 * size; i++) pre.push_back(pre.back() + f[ring[i % size]]);
        long long rounds = k / size;
        int rest = k % size;
        for (int i = 0; i < size; i++) {
            long long total = rounds * pre[size];
            for (int t = 0, at = ring[i]; t < rest; t++) {
                at = p[at];
                total += f[at];
            }
            answer[ring[i] - 1] = total;
        }
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> p(n + 1), f(n + 1);
    for (int i = 1; i <= n; i++) cin >> p[i];
    for (int i = 1; i <= n; i++) cin >> f[i];
    for (long long x : totalFees(n, k, p, f)) cout << x << ' ';
    cout << '\n';
    return 0;
}
