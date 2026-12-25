#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int cmp_event(const void* a, const void* b) {
    const int* x = (const int*)a;
    const int* y = (const int*)b;
    if (x[0] != y[0]) return x[0] < y[0] ? -1 : 1;
    return x[1] - y[1];
}
/* l[i], r[i], c[i] describe courier i. Return the number of rival pairs that meet. */
long long rival_pairs(int n, const int* l, const int* r, const int* c) {
    int (*events)[3] = malloc(2 * n * sizeof(*events));
    for (int i = 0; i < n; i++) {
        events[2 * i][0] = l[i], events[2 * i][1] = 1, events[2 * i][2] = c[i];
        events[2 * i + 1][0] = r[i], events[2 * i + 1][1] = -1, events[2 * i + 1][2] = c[i];
    }
    qsort(events, 2 * n, sizeof(*events), cmp_event);
    int* same = (int*)calloc(n + 1, sizeof(int));
    long long pairs = 0;
    int inside = 0;
    for (int i = 0; i < 2 * n; i++) {
        if (events[i][1] == 1) pairs += inside - same[events[i][2]];
        inside += events[i][1];
        same[events[i][2]] += events[i][1];
    }
    free(events);
    free(same);
    return pairs;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* l = (int*)malloc(n * sizeof(int));
    int* r = (int*)malloc(n * sizeof(int));
    int* c = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d %d", &l[i], &r[i], &c[i]);
    printf("%lld\n", rival_pairs(n, l, r, c));
    return 0;
}
