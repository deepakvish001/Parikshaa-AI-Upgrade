#include <bits/stdc++.h>
using namespace std;

int minSwaps(int n, const vector<int>& to, const vector<int>& urgent) {
    vector<int> hot(n + 1, 0);
    for (int bed : urgent) hot[bed] = 1;
    vector<bool> seen(n + 1, false);
    int total = 0;
    for (int start = 1; start <= n; start++) {
        if (seen[start]) continue;
        int bed = start, length = 0, c = 0;
        while (!seen[bed]) {
            seen[bed] = true;
            length++;
            c += hot[bed];  // viz: walk
            bed = to[bed - 1];
        }
        total += min(c, length - 1);
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> to(n), urgent(k);
    for (int& x : to) cin >> x;
    for (int& x : urgent) cin >> x;
    cout << minSwaps(n, to, urgent) << '\n';
    return 0;
}
