#include <bits/stdc++.h>
using namespace std;

// Return for each target the fewest L to H changes, or -1.
vector<int> flipsNeeded(const vector<int>& weights, const string& roster, const vector<int>& targets) {
    vector<int> order = weights;
    sort(order.begin(), order.end());
    int heavy = 0; if (roster.rfind('L') != string::npos) heavy = std::count(roster.begin(), roster.begin() + roster.rfind('L'), 'H'); else heavy = roster.size();
    vector<int> answer;
    for (int target : targets) {
        int light = lower_bound(order.begin(), order.end(), target) - order.begin();
        answer.push_back(light == (int) order.size() ? -1 : std::max(0, light - heavy));  // viz: ask
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> weights(n), targets(q);
    for (int& w : weights) cin >> w;
    string roster;
    cin >> roster;
    for (int& t : targets) cin >> t;
    for (int x : flipsNeeded(weights, roster, targets)) cout << x << ' ';
    cout << '\n';
    return 0;
}
