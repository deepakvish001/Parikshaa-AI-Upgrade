#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* a[0..n-1] are the orders. Returns the box size and writes the total cost. */
int best_box(int n, int c, const int* a, long long* total) {
    int top = 1;
    for (int i = 0; i < n; i++) {
        if (a[i] > top) top = a[i];
    }
    int* above = (int*)calloc(top + 1, sizeof(int));
    for (int i = 0; i < n; i++) above[a[i] - 1]++;
    for (int x = top - 1; x >= 0; x--) above[x] += above[x + 1];
    long long best = -1;
    int pick = 0;
    for (int k = 1; k <= top; k++) {
        long long boxes = 0;
        for (int x = 0; x < top; x += k) boxes += above[x];
        long long cost = boxes * (c + k);
        if (best < 0 || cost < best) {
            best = cost;
            pick = k;
        }
    }
    free(above);
    *total = best;
    return pick;
}

int main(void) {
    int n, c;
    if (scanf("%d %d", &n, &c) != 2) return 0;
    int* a = (int*)calloc(n, sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    long long total;
    int k = best_box(n, c, a, &total);
    printf("%d %lld\n", k, total);
    free(a);
    return 0;
}
