#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int cmp_int(const void* a, const void* b) {
    int x = *(const int*)a, y = *(const int*)b;
    return (x > y) - (x < y);
}
/* l[i] and r[i] are the minutes of courier i. Returns the couriers met and writes the starting minute. */
int best_round(int n, int d, const int* l, const int* r, int* start) {
    int* from = (int*)malloc(n * sizeof(int));
    int* to = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) {
        from[i] = l[i] - d + 1 > 0 ? l[i] - d + 1 : 0;
        to[i] = r[i];
    }
    qsort(from, n, sizeof(int), cmp_int);
    qsort(to, n, sizeof(int), cmp_int);
    int best = 0, inside = 0;
    *start = 0;
    for (int i = 0, j = 0; i < n;) {
        int enter = from[i] < to[j];
        int minute = enter ? from[i++] : to[j++];
        inside += enter ? 1 : -1;
        if (inside > best) {
            best = inside;
            *start = minute;
        }
    }
    free(from);
    free(to);
    return best;
}

int main(void) {
    int n, d;
    if (scanf("%d %d", &n, &d) != 2) return 0;
    int* l = (int*)malloc(n * sizeof(int));
    int* r = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d", &l[i], &r[i]);
    int start;
    int met = best_round(n, d, l, r, &start);
    printf("%d %d\n", met, start);
    return 0;
}
