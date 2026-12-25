#include <bits/stdc++.h>
using namespace std;

static const long long MOD = 1000000007LL;

long long inverseOf(long long base) {
    long long e = MOD - 2, out = 1;
    base %= MOD;
    while (e > 0) {
        if (e & 1) out = out * base % MOD;
        base = base * base % MOD;
        e >>= 1;
    }
    return out;
}

// left[k] and right[k] are the block of draw k (1-based). Return the list of answers.
vector<long long> sameCoach(int n, const vector<int>& c, const vector<int>& left, const vector<int>& right) {
    vector<long long> total(n + 1, 0), square(n + 1, 0);
    for (int i = 0; i < n; i++) {
        total[i + 1] = total[i] + c[i];
        square[i + 1] = square[i] + 1LL * c[i] * c[i];
    }
    vector<long long> answers;
    for (size_t k = 0; k < left.size(); k++) {
        long long t = total[right[k]] - total[left[k] - 1];
        long long s = square[right[k]] - square[left[k] - 1];
        answers.push_back(t < 2 ? -1 : (s - t) % MOD * inverseOf(((int)((unsigned)t * (unsigned)(t - 1)) % MOD + MOD) % MOD) % MOD);  // viz: draw
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> c(n), left(q), right(q);
    for (int& x : c) cin >> x;
    for (int k = 0; k < q; k++) cin >> left[k] >> right[k];
    for (long long x : sameCoach(n, c, left, right)) cout << x << '\n';
    return 0;
}
