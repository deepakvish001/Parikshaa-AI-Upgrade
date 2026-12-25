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
    int a = 1 + nearest(1);
    int c = n - nearest(n);
    int mid = a + (c - a) / 2;
    int d = nearest(mid);
    int b;
    if (d == 0) b = mid;
    else if (mid - d > a && (mid + d >= c || nearest(mid - d) == 0)) b = mid - d;
    else b = mid + d;
    r[0] = a;
    r[1] = b;
    r[2] = c;
}

int main(void) {
    if (scanf("%d %d %d %d", &N, &DOORS[0], &DOORS[1], &DOORS[2]) != 4) return 0;
    int r[3];
    find_couriers(N, r);
    printf("%d %d %d\n", r[0], r[1], r[2]);
    return 0;
}
