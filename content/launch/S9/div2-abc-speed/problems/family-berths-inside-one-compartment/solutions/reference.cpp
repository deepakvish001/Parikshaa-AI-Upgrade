#include <bits/stdc++.h>
using namespace std;

// chart[i] is '.' (free) or 'X'. Return {count of choices, smallest first berth or -1}.
pair<int, int> familySpots(const string& chart, int c, int k) {
    int run = 0, total = 0, first = -1;
    for (int i = 0; i < (int)chart.size(); i++) {
        if (i % c == 0) run = 0;
        run = chart[i] == '.' ? run + 1 : 0;  // viz: berth
        if (run >= k) {
            total++;
            if (first == -1) first = i - k + 2;
        }
    }
    return {total, first};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, c, k;
    string chart;
    cin >> n >> c >> k >> chart;
    auto [total, first] = familySpots(chart, c, k);
    cout << total << ' ' << first << '\n';
    return 0;
}
