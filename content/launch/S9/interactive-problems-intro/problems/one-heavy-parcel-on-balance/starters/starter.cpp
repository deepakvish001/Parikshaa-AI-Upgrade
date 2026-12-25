#include <bits/stdc++.h>
using namespace std;

int asked = 0, N, P, LIMIT = 0;

// 1 if parcels a..a+m-1 are heavier than b..b+m-1, -1 if lighter, 0 if equal.
int weigh(int a, int b, int m) {
    if (++asked > LIMIT) {
        printf("Too many weighings\n");
        exit(0);
    }
    if (m < 1 || min(a, b) < 1 || (long long)max(a, b) + m - 1 > N || abs(a - b) < m) {
        printf("Bad weighing\n");
        exit(0);
    }
    if (a <= P && P - a < m) return 1;
    if (b <= P && P - b < m) return -1;
    return 0;
}

// Return the number of the heavy parcel, or 0 if there is none.
int heavyParcel(int n) {
    // TODO: your code here
    return 0;
}

int main() {
    cin >> N >> P;
    for (long long power = 1; power < N + 1LL; power *= 3) LIMIT++;
    // call heavyParcel(N) and print
    return 0;
}
