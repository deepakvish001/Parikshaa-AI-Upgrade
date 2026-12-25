#include <bits/stdc++.h>
using namespace std;

// Booking i + 1 carries people[i] from from[i] to to[i]. Return its number, 0 or -1.
int bookingToCancel(int n, long long c, const vector<int>& from, const vector<int>& to, const vector<int>& people) {
    int m = people.size();
    vector<long long> change(n + 1, 0);
    for (int i = 0; i < m; i++) {
        change[from[i]] += people[i];
        change[to[i]] -= people[i];
    }
    int load = 0;
    long long excess = 0;
    int first = 0, last = 0;
    for (int leg = 1; leg < n; leg++) {
        load += change[leg];  // viz: leg
        if (load > c) {
            if (!first) first = leg;
            last = leg;
            excess = std::max(excess, (long long)load - c);
        }
    }
    if (!first) return 0;
    int best = -1;
    for (int i = 0; i < m; i++) {
        if (from[i] <= first && to[i] > last && people[i] >= excess) {  // viz: try
            if (best == -1 || people[i] < people[best - 1]) best = i + 1;
        }
    }
    return best;
}

int main() {
    int n, m;
    long long c;
    cin >> n >> m >> c;
    vector<int> from(m), to(m), people(m);
    for (int i = 0; i < m; i++) cin >> from[i] >> to[i] >> people[i];
    cout << bookingToCancel(n, c, from, to, people) << "\n";
}
