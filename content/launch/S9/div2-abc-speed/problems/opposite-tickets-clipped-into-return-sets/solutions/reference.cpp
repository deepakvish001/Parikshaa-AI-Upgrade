#include <bits/stdc++.h>
using namespace std;

// Ticket i goes from from[i] to to[i]. Return the largest number of return sets.
int returnSets(int n, const vector<int>& from, const vector<int>& to) {
    map<pair<int, int>, int> waiting;
    int sets = 0;
    for (int i = 0; i < n; i++) {
        auto it = waiting.find({to[i], from[i]});
        if (it != waiting.end() && it->second > 0) {
            it->second--;
            sets++;  // viz: clip
        } else {
            waiting[{from[i], to[i]}]++;  // viz: wait
        }
    }
    return sets;
}

int main() {
    int n;
    cin >> n;
    vector<int> from(n), to(n);
    for (int i = 0; i < n; i++) cin >> from[i] >> to[i];
    cout << returnSets(n, from, to) << "\n";
}
