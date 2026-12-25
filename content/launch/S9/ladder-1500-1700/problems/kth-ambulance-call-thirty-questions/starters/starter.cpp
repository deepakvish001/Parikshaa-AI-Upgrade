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
    // TODO: your code here
    return 0;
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
