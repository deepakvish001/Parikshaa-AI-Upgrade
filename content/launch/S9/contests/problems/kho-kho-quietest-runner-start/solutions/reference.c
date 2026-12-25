#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* a, const void* b) {
    int x = *(const int*)a, y = *(const int*)b;
    return (x > y) - (x < y);
}

/* watches holds l, r, s, e for each chaser. Returns the fewest tags and writes the delay. */
int quiet_start(int n, const int* watches, int D, int* delay) {
    int* starts = (int*)malloc(n * sizeof(int));
    int* frees = (int*)malloc(n * sizeof(int));
    for (int k = 0; k < n; k++) {
        starts[k] = watches[4 * k + 2] - watches[4 * k + 1];
        frees[k] = watches[4 * k + 3] - watches[4 * k] + 1;
    }
    qsort(starts, n, sizeof(int), by_value);
    qsort(frees, n, sizeof(int), by_value);
    int i = 0, done = 0, best = n + 1;
    *delay = 0;
    for (int j = -1; j < n; j++) {
        int d = j < 0 ? 0 : frees[j];
        if (d < 0 || d > D) continue;
        while (i < n && starts[i] <= d) i++;
        while (done < n && frees[done] <= d) done++;
        int tags = i - done;
        if (tags < best) {
            best = tags;
            *delay = d;
        }
    }
    free(starts);
    free(frees);
    return best;
}

int main(void) {
    int n, D;
    if (scanf("%d %d", &n, &D) != 2) return 0;
    int* watches = (int*)malloc(4 * n * sizeof(int));
    for (int i = 0; i < 4 * n; i++) scanf("%d", &watches[i]);
    int delay;
    int tags = quiet_start(n, watches, D, &delay);
    printf("%d %d\n", tags, delay);
    free(watches);
    return 0;
}
