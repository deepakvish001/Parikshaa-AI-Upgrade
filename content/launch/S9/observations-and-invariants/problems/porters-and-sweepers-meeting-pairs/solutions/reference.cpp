#include <bits/stdc++.h>
using namespace std;

// worker i has type kind[i] ('P' or 'S') and starts at (r[i], c[i]). Return the number of pairs.
long long meetingPairs(const string& kind, const vector<int>& r, const vector<int>& c) {
    long long group[6] = {0, 0, 0, 0, 0, 0};
    long long porters = 0, sweepers = 0, total = 0;
    for (size_t i = 0; i < kind.size(); i++) {
        int key;
        if (kind[i] == 'P') {
            key = (r[i] + c[i]) % 2;
            total += group[key] + sweepers;
            porters++;
        } else {
            key = 2 + 2 * (r[i] % 2) + c[i] % 2;
            total += group[key] + porters;
            sweepers++;
        }
        group[key]++;  // viz: join
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int rows, cols, k;
    cin >> rows >> cols >> k;
    string kind(k, 'P');
    vector<int> r(k), c(k);
    for (int i = 0; i < k; i++) cin >> kind[i] >> r[i] >> c[i];
    cout << meetingPairs(kind, r, c) << '\n';
    return 0;
}
