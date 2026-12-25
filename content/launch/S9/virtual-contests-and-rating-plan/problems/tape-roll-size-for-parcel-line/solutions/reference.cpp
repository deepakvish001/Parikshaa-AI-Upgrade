#include <bits/stdc++.h>
using namespace std;

// a[i] is the tape for parcel i. Return {smallest total, smallest length}.
pair<long long, int> bestRoll(int n, int F, int H, const vector<int>& a) {
    int total = 0, longest = 0;
    for (int need : a) {
        total += need;
        longest = max(longest, need);
    }
    vector<int> last(total + 1, 0);
    int done = 0;
    for (int need : a) {
        done += need;
        last[done] = done;
    }
    for (int x = 1; x <= total; x++) last[x] = max(last[x], last[x - 1]);
    long long best = LLONG_MAX;
    int chosen = 0;
    for (int length = longest; length <= total; length++) {
        int rolls = 1;
        for (int at = 0; at < total - length; at = last[at + length]) rolls++;
        long long cost = (long long)rolls * ((long long)length + F) + (long long)H * length;
        if (cost < best) {  // viz: try
            best = cost;
            chosen = length;
        }
    }
    return {best, chosen};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, F, H;
    cin >> n >> F >> H;
    vector<int> a(n);
    for (int& v : a) cin >> v;
    auto [best, length] = bestRoll(n, F, H, a);
    cout << best << ' ' << length << '\n';
    return 0;
}
