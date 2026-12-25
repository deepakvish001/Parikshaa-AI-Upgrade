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

void search(int l, int r, int wet, vector<int>& found) {
    if (wet == 0) return;
    if (wet == r - l + 1) {
        for (int x = l; x <= r; x++) found.push_back(x);
        return;
    }
    int mid = (l + r) / 2;
    int left = scan(l, mid);
    search(l, mid, left, found);
    search(mid + 1, r, wet - left, found);
}

// Return the wet slots in increasing order.
vector<int> wetSlots(int n) {
    vector<int> found;
    search(1, n, scan(1, n), found);
    return found;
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
    vector<int> found = wetSlots(N);
    printf("%d\n", (int)found.size());
    for (int x : found) printf("%d ", x);
    if (!found.empty()) printf("\n");
    return 0;
}
