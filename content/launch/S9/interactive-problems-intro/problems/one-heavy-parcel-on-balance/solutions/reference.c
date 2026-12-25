#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int asked = 0, N, P, LIMIT = 0;

/* 1 if parcels a..a+m-1 are heavier than b..b+m-1, -1 if lighter, 0 if equal. */
int weigh(int a, int b, int m) {
    if (++asked > LIMIT) {
        printf("Too many weighings\n");
        exit(0);
    }
    int low = a < b ? a : b, high = a < b ? b : a;
    if (m < 1 || low < 1 || (long long)high + m - 1 > N || high - low < m) {
        printf("Bad weighing\n");
        exit(0);
    }
    if (a <= P && P - a < m) return 1;
    if (b <= P && P - b < m) return -1;
    return 0;
}

/* Returns the number of the heavy parcel, or 0 if there is none. */
int heavy_parcel(int n) {
    int lo = 1, hi = n, none = 1;
    while (hi - lo + 1 + none > 1) {
        int total = hi - lo + 1 + none;
        if (total == 2 && none) {
            int other = lo > 1 ? 1 : 2;
            return weigh(lo, other, 1) == 1 ? lo : 0;
        }
        long long third = 1;
        while (3 * third < total) third *= 3;
        int m = (total - third + 1) / 2;
        int result = weigh(lo, lo + m, m);
        if (result == 1) {
            hi = lo + m - 1;
            none = 0;
        } else if (result == -1) {
            lo += m;
            hi = lo + m - 1;
            none = 0;
        } else {
            lo += 2 * m;
        }
    }
    return none ? 0 : lo;
}

int main(void) {
    if (scanf("%d %d", &N, &P) != 2) return 0;
    for (long long power = 1; power < N + 1LL; power *= 3) LIMIT++;
    printf("%d\n", heavy_parcel(N));
    return 0;
}
