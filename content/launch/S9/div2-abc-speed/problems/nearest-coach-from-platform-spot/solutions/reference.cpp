#include <bits/stdc++.h>
using namespace std;

// Coach i covers [s + (i - 1) * (L + g), that + L]. Return {coach, distance}.
pair<long long, long long> nearestCoach(long long n, long long L, long long g, long long s, long long x) {
    if (x <= s) return {1, s - x};
    long long block = L + g;  // viz: size
    long long full = (x - s) / block;  // viz: which
    if (full >= n - 1) return {n, max(0LL, x - (s + (n - 1) * block + L))};
    long long offset = (x - s) % block;  // viz: where
    if (offset <= L) return {full + 1, 0};
    long long behind = offset - L;  // viz: behind
    long long ahead = block - offset;  // viz: ahead
    if (behind <= ahead) return {full + 1, behind};
    return {full + 2, ahead};
}

int main() {
    long long n, L, g, s, x;
    cin >> n >> L >> g >> s >> x;
    auto [coach, away] = nearestCoach(n, L, g, s, x);
    cout << coach << ' ' << away << '\n';
    return 0;
}
