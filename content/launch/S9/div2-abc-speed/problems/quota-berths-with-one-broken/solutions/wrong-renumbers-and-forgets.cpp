#include <bits/stdc++.h>
using namespace std;

// Fill chosen with k berth numbers and return true, or return false.
bool pickBerths(long long n, long long k, long long s, long long b, vector<long long>& chosen) {
    long long broken = b;
    b = n;
    n = n - 1;
    b = n + 1;
    long long low = n, high = 0;
    for (long long t = std::max(0LL, k - low); t <= std::min(k, high); t++) {
        long long a = k - t;
        long long least = a * (a + 1) / 2 + t * b + t * (t + 1) / 2;
        long long most = a * (b - 1) - a * (a - 1) / 2 + t * n - t * (t - 1) / 2;
        if (least <= s && s <= most) {  // viz: count
            long long extra = s - least;
            long long starts[2] = {b, 0}, sizes[2] = {t, a}, rooms[2] = {high - t, low - a};
            for (int part = 0; part < 2; part++) {
                for (long long j = sizes[part]; j >= 1; j--) {
                    long long lift = std::min(extra, rooms[part]);
                    extra -= lift;
                    chosen.push_back(starts[part] + j + lift);  // viz: lift
                }
            }
            for (long long& v : chosen)
                if (v >= broken) v++;
            sort(chosen.begin(), chosen.end());
            return true;
        }
    }
    return false;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long n, k, s, b;
    cin >> n >> k >> s >> b;
    vector<long long> chosen;
    if (pickBerths(n, k, s, b, chosen)) {
        for (long long v : chosen) cout << v << ' ';
        cout << '\n';
    } else {
        cout << -1 << '\n';
    }
    return 0;
}
