#include <bits/stdc++.h>
using namespace std;

// Return the number of lit patches after each press.
vector<int> litBlocks(int n, const vector<int>& presses) {
    static set<int> on;
    static int patches = 0;
    vector<int> answers;
    for (int x : presses) {
        int joined = (int)on.count(x - 1) + (int)on.count(x + 1);
        if (on.count(x)) {
            on.erase(x);
            patches += joined - 1;  // viz: off
        } else {
            on.insert(x);
            patches += 1 - joined;  // viz: on
        }
        answers.push_back(patches);
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int n, q;
        cin >> n >> q;
        vector<int> presses(q);
        for (int& x : presses) cin >> x;
        for (int v : litBlocks(n, presses)) cout << v << ' ';
        cout << '\n';
    }
    return 0;
}
