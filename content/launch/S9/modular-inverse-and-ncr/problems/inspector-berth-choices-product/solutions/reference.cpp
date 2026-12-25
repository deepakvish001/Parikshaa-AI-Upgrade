#include <bits/stdc++.h>
using namespace std;

static const long long MOD = 1000000007LL;

long long inverseOf(long long base) {
    long long e = MOD - 2, out = 1;
    while (e > 0) {
        if (e & 1) out = out * base % MOD;
        base = base * base % MOD;
        e >>= 1;
    }
    return out;
}

// coach[k] (1-based) gets value[k] free berths. Return the list of answers.
vector<long long> planCounts(int n, vector<int> a, const vector<int>& coach, const vector<int>& value) {
    long long product = 1;
    int zeros = 0;
    for (int x : a) {
        if (x == 0) zeros++;
        else product = product * x % MOD;
    }
    vector<long long> answers;
    for (size_t k = 0; k < coach.size(); k++) {
        int i = coach[k] - 1, v = value[k], old = a[i];
        if (old == 0) zeros--;
        else product = product * inverseOf(old) % MOD;
        if (v == 0) zeros++;
        else product = product * v % MOD;
        a[i] = v;
        answers.push_back(zeros ? 0 : product);  // viz: change
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> a(n), coach(q), value(q);
    for (int& x : a) cin >> x;
    for (int k = 0; k < q; k++) cin >> coach[k] >> value[k];
    for (long long x : planCounts(n, a, coach, value)) cout << x << '\n';
    return 0;
}
