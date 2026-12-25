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

// Platform i is crossed with probability a[i]/b[i]. Return the expected minutes of each question, mod 1000000007.
vector<long long> walkTimes(int n, const vector<int>& a, const vector<int>& b, const vector<int>& left, const vector<int>& right) {
    vector<long long> total(n + 1, 0);
    long long step = 0;
    for (int i = 0; i < n; i++) {
        int previous = (int)step;
        int product = (int)((unsigned)(b[i] - a[i]) * (unsigned)previous);
        step = ((b[i] + (long long)product) % MOD + MOD) % MOD * inverseOf(a[i]) % MOD;
        total[i + 1] = (total[i] + step) % MOD;  // viz: step
    }
    vector<long long> answers;
    for (size_t k = 0; k < left.size(); k++) answers.push_back((total[right[k]] - total[left[k]] + MOD) % MOD);
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> a(n), b(n), left(q), right(q);
    for (int i = 0; i < n; i++) cin >> a[i] >> b[i];
    for (int k = 0; k < q; k++) cin >> left[k] >> right[k];
    for (long long v : walkTimes(n, a, b, left, right)) cout << v << '\n';
    return 0;
}
