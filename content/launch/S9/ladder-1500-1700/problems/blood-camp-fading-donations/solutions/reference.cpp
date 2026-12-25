#include <bits/stdc++.h>
using namespace std;

long long mostBlood(const vector<long long>& a, const vector<long long>& b, int k) {
    vector<pair<long long, long long>> people;
    for (size_t i = 0; i < a.size(); i++) people.push_back({b[i], a[i]});
    sort(people.rbegin(), people.rend());
    vector<long long> best(k + 1, LLONG_MIN / 4);
    best[0] = 0;
    long long top = 0;
    for (auto& [loss, gain] : people) {
        for (int t = k; t > 0; t--) best[t] = max(best[t], best[t - 1] + gain - loss * (t - 1));
        top = best[k];  // viz: person
    }
    return top;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<long long> a(n), b(n);
    for (int i = 0; i < n; i++) cin >> a[i] >> b[i];
    cout << mostBlood(a, b, k) << '\n';
    return 0;
}
