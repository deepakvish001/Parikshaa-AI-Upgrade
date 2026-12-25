#include <bits/stdc++.h>
using namespace std;

long long leastBill(const vector<int>& t, const vector<int>& d, const vector<int>& x, const vector<int>& y) {
    int n = t.size();
    vector<array<int, 4>> rows(n);
    int top = 0;
    for (int i = 0; i < n; i++) {
        rows[i] = {d[i], t[i], x[i], y[i]};
        top = max(top, d[i]);
    }
    sort(rows.begin(), rows.end());
    const long long none = 1000000000000LL;
    vector<long long> best(top + 1, none), after(top + 1);
    best[0] = 0;
    long long total = 0;
    for (auto [due, mins, onA, onB] : rows) {
        fill(after.begin(), after.end(), none);
        for (int a = 0; a <= min<long long>(total, top); a++) {
            if (best[a] == none) continue;
            if (a + mins <= due) after[a + mins] = min(after[a + mins], best[a] + onA);
            if (total - a + mins <= due) after[a] = min(after[a], best[a] + onB);
        }
        best.swap(after);
        total += mins;  // viz: banner
    }
    long long answer = *min_element(best.begin(), best.end());
    return answer == none ? -1 : answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> t(n), d(n), x(n), y(n);
    for (int i = 0; i < n; i++) cin >> t[i] >> d[i] >> x[i] >> y[i];
    cout << leastBill(t, d, x, y) << '\n';
    return 0;
}
