#include <bits/stdc++.h>
using namespace std;

// sheets[i] = {x, y}. Return the area under at least k sheets.
long long sheetArea(vector<pair<long long, long long>> sheets, int k) {
    sort(sheets.rbegin(), sheets.rend());
    priority_queue<long long, vector<long long>, greater<long long>> top;
    long long area = 0;
    int n = sheets.size();
    for (int i = 0; i < n; i++) {
        top.push(sheets[i].second);  // viz: add
        if ((int)top.size() > k) top.pop();
        long long left = i + 1 < n ? sheets[i + 1].first : 0;
        if ((int)top.size() == k) {
            area += (sheets[i].first - left) * top.top();  // viz: strip
        }
    }
    return area;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<pair<long long, long long>> sheets(n);
    for (auto& s : sheets) cin >> s.first >> s.second;
    cout << sheetArea(sheets, k) << '\n';
    return 0;
}
