#include <bits/stdc++.h>
using namespace std;

// p[i] is the home of the parcel on shelf i, 1-indexed. Return the turns or -1.
int fewestTurns(int n, const vector<int>& p) {
    vector<char> seen(n + 1, 0);
    int odd = 0, even = 0;
    for (int start = 1; start <= n; start++) {
        if (seen[start]) continue;
        int length = 0;
        for (int at = start; !seen[at]; at = p[at]) {
            seen[at] = 1;
            length++;  // viz: walk
        }
        if (length % 2) odd++;
        else even++;
    }
    if (even % 2) return -1;
    return (n - odd) / 2;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> p(n + 1);
    for (int i = 1; i <= n; i++) cin >> p[i];
    cout << fewestTurns(n, p) << '\n';
    return 0;
}
