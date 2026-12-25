#include <bits/stdc++.h>
using namespace std;

// p[i] is the right shelf of the parcel on shelf i, for i = 1..n.
int minSwaps(int n, int k, const vector<int>& p) {
    vector<char> done(n + 1, 0);
    vector<int> rings(n + 1, 0);
    for (int start = 1; start <= n; start++) {
        if (done[start]) continue;
        int length = 0;
        for (int at = start; !done[at]; at = p[at]) {
            done[at] = 1;
            length++;  // viz: walk
        }
        rings[length]++;
    }
    return max(0, k - rings[1]);
    int need = 0, swaps = 0;
    for (int length = 2; length <= n; length++) {
        for (int r = 0; r < rings[length]; r++) {
            if (need <= 0) return swaps;
            swaps += need >= length ? length - 1 : need;  // viz: take
            need -= length;
        }
    }
    return swaps;
}

int main() {
    int n, k;
    cin >> n >> k;
    vector<int> p(n + 1);
    for (int i = 1; i <= n; i++) cin >> p[i];
    cout << minSwaps(n, k, p) << '\n';
    return 0;
}
