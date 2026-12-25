#include <bits/stdc++.h>
using namespace std;

long long countSettings(int n, int s, int t, const vector<int>& a, const vector<int>& b) {
    const int mask = (1 << 30) - 1;
    int half = n / 2;
    vector<int> front = {s};
    for (int i = 0; i < half; i++) {
        vector<int> next_codes;
        for (int x : front) {
            next_codes.push_back((int)(((long long)x + a[i]) & mask));
            next_codes.push_back(x ^ b[i]);
        }
        front.swap(next_codes);
    }
    vector<int> back = {t};
    for (int i = n - 1; i >= half; i--) {
        vector<int> prev_codes;
        for (int y : back) {
            prev_codes.push_back((y - a[i]) & mask);
            prev_codes.push_back(y ^ b[i]);
        }
        back.swap(prev_codes);  // viz: undo
    }
    sort(front.begin(), front.end());
    long long total = 0;
    for (int y : back) {
        auto range = equal_range(front.begin(), front.end(), y);
        total += range.second - range.first;  // viz: meet
    }
    return total;
}

int main() {
    int n, s, t;
    cin >> n >> s >> t;
    vector<int> a(n), b(n);
    for (auto& x : a) cin >> x;
    for (auto& x : b) cin >> x;
    cout << countSettings(n, s, t, a, b) << '\n';
    return 0;
}
