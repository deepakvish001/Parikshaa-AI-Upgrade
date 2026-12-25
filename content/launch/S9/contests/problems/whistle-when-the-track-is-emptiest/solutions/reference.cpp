#include <bits/stdc++.h>
using namespace std;

pair<int, int> quietSecond(int n, int T, const vector<int>& l, const vector<int>& r) {
    vector<int> starts = l, ends = r;
    sort(starts.begin(), starts.end());
    sort(ends.begin(), ends.end());
    int best = n + 1, when = 0, begun = 0, done = 0;
    for (int i = -1; i < n; i++) {
        int second = i < 0 ? 1 : ends[i] + 1;
        if (second > T) break;
        while (begun < n && starts[begun] <= second) begun++;
        while (done < n && ends[done] < second) done++;
        if (begun - done < best) {  // viz: check
            best = begun - done;
            when = second;
        }
    }
    return {when, best};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, T;
    cin >> n >> T;
    vector<int> l(n), r(n);
    for (int i = 0; i < n; i++) cin >> l[i] >> r[i];
    auto [when, count] = quietSecond(n, T, l, r);
    cout << when << ' ' << count << '\n';
    return 0;
}
