#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* a, const void* b) {
    int x = *(const int*)a, y = *(const int*)b;
    return (x > y) - (x < y);
}

/* Returns the second and writes the number of athletes in it. */
int quiet_second(int n, int T, const int* l, const int* r, int* count) {
    int* starts = (int*)malloc(sizeof(int) * n);
    int* ends = (int*)malloc(sizeof(int) * n);
    for (int i = 0; i < n; i++) {
        starts[i] = l[i];
        ends[i] = r[i];
    }
    qsort(starts, n, sizeof(int), by_value);
    qsort(ends, n, sizeof(int), by_value);
    int best = n + 1, when = 0, begun = 0, done = 0;
    for (int i = -1; i < n; i++) {
        int second = i < 0 ? 1 : ends[i] + 1;
        if (second > T) break;
        while (begun < n && starts[begun] <= second) begun++;
        while (done < n && ends[done] < second) done++;
        if (begun - done < best) {
            best = begun - done;
            when = second;
        }
    }
    free(starts);
    free(ends);
    *count = best;
    return when;
}

int main(void) {
    int n, T;
    if (scanf("%d %d", &n, &T) != 2) return 0;
    int* l = (int*)malloc(sizeof(int) * n);
    int* r = (int*)malloc(sizeof(int) * n);
    for (int i = 0; i < n; i++) scanf("%d %d", &l[i], &r[i]);
    int count;
    int when = quiet_second(n, T, l, r, &count);
    printf("%d %d\n", when, count);
    free(l);
    free(r);
    return 0;
}
