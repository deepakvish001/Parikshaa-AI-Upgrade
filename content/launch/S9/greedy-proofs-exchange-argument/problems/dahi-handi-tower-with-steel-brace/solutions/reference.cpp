#include <bits/stdc++.h>
using namespace std;

long long bestCheer(const vector<int>& w, const vector<int>& s, const vector<int>& v) {
    int n = w.size();
    int top = *max_element(s.begin(), s.end()) + *max_element(w.begin(), w.end());
    vector<pair<int, int>> order;
    for (int i = 0; i < n; i++) order.push_back({w[i] + s[i], i});
    sort(order.begin(), order.end());
    const long long low = -1000000000000LL;
    vector<long long> open(top + 1, low), braced(top + 1, low);
    open[0] = 0;
    for (auto& entry : order) {
        int i = entry.second;
        int most = min(s[i], top - w[i]);
        vector<long long> nextOpen = open, nextBraced = braced;
        for (int x = 0; x <= top; x++) nextBraced[x] = max(nextBraced[x], open[x] + v[i]);
        for (int x = 0; x <= most; x++) {
            nextOpen[x + w[i]] = max(nextOpen[x + w[i]], open[x] + v[i]);
            nextBraced[x + w[i]] = max(nextBraced[x + w[i]], braced[x] + v[i]);
        }
        open.swap(nextOpen);
        braced.swap(nextBraced);  // viz: boy
    }
    return *max_element(braced.begin(), braced.end());
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> w(n), s(n), v(n);
    for (int i = 0; i < n; i++) cin >> w[i] >> s[i] >> v[i];
    cout << bestCheer(w, s, v) << '\n';
    return 0;
}
