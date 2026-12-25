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
    /* TODO: your code here */
    return 0;
}

int main(void) {
    if (scanf("%d %d", &N, &P) != 2) return 0;
    for (long long power = 1; power < N + 1LL; power *= 3) LIMIT++;
    /* call heavy_parcel(N) and print */
    return 0;
}
