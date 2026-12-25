#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int min_swaps(int n, const int* b, const int* c) {
    char* done = (char*)calloc(n, 1);
    int* closed = (int*)calloc(n + 1, sizeof(int));
    int cycles = 0, total = 0, most = 0, low = c[0], high = c[0];
    for (int start = 0; start < n; start++) {
        if (c[start] < low) low = c[start];
        if (c[start] > high) high = c[start];
        if (done[start]) continue;
        int size = 0, one_club = 1;
        for (int lane = start; !done[lane]; lane = b[lane] - 1) {
            done[lane] = 1;
            size++;
            if (c[lane] != c[start]) one_club = 0;
        }
        cycles++;
        if (size > 1 && one_club) {
            total++;
            if (++closed[c[start]] > most) most = closed[c[start]];
        }
    }
    free(done);
    free(closed);
    if (total == 0) return n - cycles;
    if (low == high) return -1;
    int joins = (total + 1) / 2;
    if (most > joins) joins = most;
    return n - cycles + 2 * joins;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* b = (int*)malloc(sizeof(int) * n);
    int* c = (int*)malloc(sizeof(int) * n);
    for (int i = 0; i < n; i++) scanf("%d", &b[i]);
    for (int i = 0; i < n; i++) scanf("%d", &c[i]);
    printf("%d\n", min_swaps(n, b, c));
    free(b);
    free(c);
    return 0;
}
