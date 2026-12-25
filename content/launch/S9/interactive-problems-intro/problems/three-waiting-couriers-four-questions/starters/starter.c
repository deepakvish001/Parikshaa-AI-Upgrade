#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int asked = 0, N, DOORS[3];

/* Distance from door x to the closest courier. At most 4 calls. */
int nearest(int x) {
    if (++asked > 4 || x < 1 || x > N) {
        printf("Too many questions\n");
        exit(0);
    }
    int best = 2000000000;
    for (int i = 0; i < 3; i++) {
        int gap = abs(x - DOORS[i]);
        if (gap < best) best = gap;
    }
    return best;
}

/* Writes the three doors into r in increasing order. */
void find_couriers(int n, int* r) {
    /* TODO: your code here */
    r[0] = r[1] = r[2] = 0;
}

int main(void) {
    if (scanf("%d %d %d %d", &N, &DOORS[0], &DOORS[1], &DOORS[2]) != 4) return 0;
    /* call find_couriers(N, r) and print */
    return 0;
}
