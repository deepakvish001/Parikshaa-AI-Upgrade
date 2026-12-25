#include <bits/stdc++.h>
using namespace std;

static vector<int> registerOfBadges;
static int asked = 0;

int ask(int lo, int hi) {
    if (++asked > 30) {
        printf("Too many questions\n");
        exit(0);
    }
    return upper_bound(registerOfBadges.begin(), registerOfBadges.end(), hi) - lower_bound(registerOfBadges.begin(), registerOfBadges.end(), lo);
}

// Return the badge number of the ambulance called k-th.
int findBadge(int n, int y, int k) {
    int low = 0;
    for (int bit = 29; bit >= 0; bit--) {
        int first = y >> bit & 1;
        int start = low + (first << bit);
        int count = ask(start, start + ((1 << bit) - 1));
        if (k <= count) {
            low = start;
        } else {
            k -= count;
            low += (1 - first) << bit;  // viz: skip
        }
    }
    return low;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, y, k;
    cin >> n >> y >> k;
    registerOfBadges.resize(n);
    for (int& x : registerOfBadges) cin >> x;
    sort(registerOfBadges.begin(), registerOfBadges.end());
    printf("%d\n", findBadge(n, y, k));
    return 0;
}
