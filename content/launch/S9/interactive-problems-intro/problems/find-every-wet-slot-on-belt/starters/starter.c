#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int asked = 0, N, D;
long long LIMIT = 1;
int* WET; /* WET[i] is the number of wet slots among 1..i */

/* The number of wet slots from l to r. */
int scan(int l, int r) {
    if (++asked > LIMIT || l < 1 || l > r || r > N) {
        printf("Too many questions\n");
        exit(0);
    }
    return WET[r] - WET[l - 1];
}


/* Writes the wet slots into found in increasing order and returns how many there are. */
int wet_slots(int n, int* found) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    if (scanf("%d %d", &N, &D) != 2) return 0;
    WET = (int*)calloc(N + 1, sizeof(int));
    for (int i = 0, x; i < D; i++) {
        scanf("%d", &x);
        WET[x] = 1;
    }
    for (int i = 1; i <= N; i++) WET[i] += WET[i - 1];
    for (long long size = 1; size < N; size *= 2) LIMIT += size < D ? size : D;
    /* call wet_slots(N, found) and print */
    free(WET);
    return 0;
}
