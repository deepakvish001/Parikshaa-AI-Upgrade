#include <bits/stdc++.h>
using namespace std;

int asked = 0, N, D;
long long LIMIT = 1;
vector<int> WET;  // WET[i] is the number of wet slots among 1..i

// The number of wet slots from l to r.
int scan(int l, int r) {
    if (++asked > LIMIT || l < 1 || l > r || r > N) {  // viz: scan
        printf("Too many questions\n");
        exit(0);
    }
    return WET[r] - WET[l - 1];
}


// Return the wet slots in increasing order.
vector<int> wetSlots(int n) {
    // TODO: your code here
    return {};
}

int main() {
    scanf("%d %d", &N, &D);
    WET.assign(N + 1, 0);
    for (int i = 0, x; i < D; i++) {
        scanf("%d", &x);
        WET[x] = 1;
    }
    for (int i = 1; i <= N; i++) WET[i] += WET[i - 1];
    for (long long size = 1; size < N; size *= 2) LIMIT += min<long long>(size, D);
    // call wetSlots(N) and print
    return 0;
}
