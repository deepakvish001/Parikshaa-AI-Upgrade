#include <bits/stdc++.h>
using namespace std;

// ask[i] = {l, r, j}. Return the q answers in order.
vector<long long> loopSeconds(int n, const vector<long long>& len, int q, const vector<array<long long, 3>>& ask) {
    vector<long long> before(n + 1, 0);
    for (int i = 0; i < n; i++) before[i + 1] = before[i] + len[i];
    long long period = before[n];
    auto heard = [&](long long x, int j) {
        long long rest = x % period - before[j - 1];
        long long part = min(len[j - 1], max(0LL, rest));
        int rounds = x / period;
        return rounds * len[j - 1] + part;
    };
    vector<long long> answers;
    for (const auto& a : ask) {
        answers.push_back(heard(a[1], a[2]) - heard(a[0] - 1, a[2]));  // viz: ask
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<long long> len(n);
    for (auto& x : len) cin >> x;
    vector<array<long long, 3>> ask(q);
    for (auto& a : ask) cin >> a[0] >> a[1] >> a[2];
    for (long long x : loopSeconds(n, len, q, ask)) cout << x << '\n';
    return 0;
}
