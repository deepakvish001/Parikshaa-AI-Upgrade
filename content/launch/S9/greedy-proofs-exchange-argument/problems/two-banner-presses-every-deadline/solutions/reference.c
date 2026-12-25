#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_due(const void* a, const void* b) {
    return ((const int*)a)[0] - ((const int*)b)[0];
}

long long least_bill(int n, const int* t, const int* d, const int* x, const int* y) {
    int* rows = malloc(4 * n * sizeof(int));
    int top = 0;
    for (int i = 0; i < n; i++) {
        rows[4 * i] = d[i];
        rows[4 * i + 1] = t[i];
        rows[4 * i + 2] = x[i];
        rows[4 * i + 3] = y[i];
        if (d[i] > top) top = d[i];
    }
    qsort(rows, n, 4 * sizeof(int), by_due);
    const long long none = 1000000000000LL;
    long long* best = malloc((top + 1) * sizeof(long long));
    long long* after = malloc((top + 1) * sizeof(long long));
    for (int a = 0; a <= top; a++) best[a] = none;
    best[0] = 0;
    int total = 0;
    for (int i = 0; i < n; i++) {
        int due = rows[4 * i], mins = rows[4 * i + 1];
        for (int a = 0; a <= top; a++) after[a] = none;
        for (int a = 0; a <= (total < top ? total : top); a++) {
            if (best[a] == none) continue;
            if (a + mins <= due && best[a] + rows[4 * i + 2] < after[a + mins]) after[a + mins] = best[a] + rows[4 * i + 2];
            if (total - a + mins <= due && best[a] + rows[4 * i + 3] < after[a]) after[a] = best[a] + rows[4 * i + 3];
        }
        long long* swap = best;
        best = after;
        after = swap;
        total += mins;
    }
    long long answer = none;
    for (int a = 0; a <= top; a++)
        if (best[a] < answer) answer = best[a];
    free(rows);
    free(best);
    free(after);
    return answer == none ? -1 : answer;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* t = malloc(n * sizeof(int));
    int* d = malloc(n * sizeof(int));
    int* x = malloc(n * sizeof(int));
    int* y = malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d %d %d", &t[i], &d[i], &x[i], &y[i]);
    printf("%lld\n", least_bill(n, t, d, x, y));
    return 0;
}
