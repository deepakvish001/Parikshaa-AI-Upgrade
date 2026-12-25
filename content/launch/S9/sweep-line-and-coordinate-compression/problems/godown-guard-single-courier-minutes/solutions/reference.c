#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int cmp_int(const void* a, const void* b) {
    int x = *(const int*)a, y = *(const int*)b;
    return (x > y) - (x < y);
}
/* in[i] and out[i] are the minutes of visit i. Return the minutes with exactly one courier inside. */
long long watch_minutes(int n, int* in, int* out) {
    qsort(in, n, sizeof(int), cmp_int);
    qsort(out, n, sizeof(int), cmp_int);
    long long total = 0;
    int inside = 0, last = 0;
    for (int i = 0, j = 0; j < n;) {
        int enter = i < n && in[i] < out[j];
        int minute = enter ? in[i++] : out[j++];
        if (inside == 1) total += minute - last;
        inside += enter ? 1 : -1;
        last = minute;
    }
    return total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* in = (int*)malloc(n * sizeof(int));
    int* out = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d", &in[i], &out[i]);
    printf("%lld\n", watch_minutes(n, in, out));
    return 0;
}
