#include <bits/stdc++.h>
using namespace std;

// times[i] is "HH:MM". Return {days, minutes}.
pair<long long, long long> logSpan(const vector<string>& times) {
    auto toMinutes = [](const string& t) { return stoi(t.substr(0, 2)) * 60 + stoi(t.substr(3, 2)); };
    long long days = 1, passed = 0;
    int before = toMinutes(times[0]);
    for (size_t i = 1; i < times.size(); i++) {
        int now = toMinutes(times[i]);
        if (now <= before) {
            days++;
            passed += 1440;
        }
        passed += now - before;  // viz: gap
        before = now;
    }
    return {days, passed};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<string> times(n);
    for (auto& t : times) cin >> t;
    auto [days, passed] = logSpan(times);
    cout << days << ' ' << passed << '\n';
    return 0;
}
