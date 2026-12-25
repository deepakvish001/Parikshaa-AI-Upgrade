#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long x, y;
} Key;

static int by_key(const void* p, const void* q) {
    const Key* a = (const Key*)p;
    const Key* b = (const Key*)q;
    if (a->x != b->x) return a->x < b->x ? -1 : 1;
    if (a->y != b->y) return a->y < b->y ? -1 : 1;
    return 0;
}
/* Return the number of stretches that can be made all zero. */
long long count_stretches(int n, const int* a) {
    Key* keys = (Key*)malloc((n + 1) * sizeof(Key));
    long long totals[3] = {0, 0, 0};
    keys[0].x = 0;
    keys[0].y = 0;
    for (int i = 0; i < n; i++) {
        totals[i % 3] += a[i];
        keys[i + 1].x = totals[0] - totals[1];
        keys[i + 1].y = totals[1] - totals[2];
    }
    qsort(keys, n + 1, sizeof(Key), by_key);
    long long answer = 0, run = 0;
    for (int i = 1; i <= n; i++) {
        run = by_key(&keys[i], &keys[i - 1]) == 0 ? run + 1 : 0;
        answer += run;
    }
    free(keys);
    return answer;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%lld\n", count_stretches(n, a));
    free(a);
    return 0;
}
