#include <bits/stdc++.h>
using namespace std;

// Patient i is awake from l[i] to r[i]; rounds are at x, x+P, ... Return {met, count of x}.
pair<int, int> bestOffset(int n, int P, const vector<int>& l, const vector<int>& r) {
    vector<pair<int, int>> events;
    int always = 0;
    for (int i = 0; i < n; i++) {
        if (r[i] - l[i] + 1 >= P) {
            always++;
            continue;
        }
        int a = l[i] % P, b = r[i] % P;
        if (a > b) swap(a, b);
        if (a <= b) {
            events.push_back({a, 1});
            events.push_back({b + 1, -1});
        } else {
            events.push_back({0, 1});
            events.push_back({b + 1, -1});
            events.push_back({a, 1});
            events.push_back({P, -1});
        }
    }
    sort(events.begin(), events.end());
    events.push_back({P, 0});
    int best = -1, ways = 0;
    int cur = always, last = 0;
    for (auto [at, change] : events) {
        if (at > last) {
            if (cur > best) {
                best = cur;
                ways = at - last;
            } else if (cur == best) {
                ways += at - last;
            }
            last = at;
        }
        cur += change;  // viz: end
    }
    return {best, ways};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, P;
    cin >> n >> P;
    vector<int> l(n), r(n);
    for (int i = 0; i < n; i++) cin >> l[i] >> r[i];
    auto [met, ways] = bestOffset(n, P, l, r);
    cout << met << ' ' << ways << '\n';
    return 0;
}
