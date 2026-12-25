#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* a, const void* b) {
    long long x = *(const long long*)a, y = *(const long long*)b;
    return (x > y) - (x < y);
}

int fewest_counters(int n, int c, const int* s, const int* e, const int* g) {
    long long* starts = malloc(n * sizeof(long long));
    long long* ends = malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) {
        starts[i] = (long long)s[i] * 131072 + i;
        ends[i] = (long long)e[i] * 131072 + i;
    }
    qsort(starts, n, sizeof(long long), by_value);
    qsort(ends, n, sizeof(long long), by_value);
    int* head = malloc((n + 1) * sizeof(int));
    int* below = malloc(n * sizeof(int));
    char* taken = calloc(n, 1);
    for (int i = 0; i <= n; i++) head[i] = -1;
    int freed = 0, washed = 0, common = 0, counters = 0;
    for (int k = 0; k < n; k++) {
        int i = (int)(starts[k] % 131072);
        while (freed < n && ends[freed] / 131072 <= s[i]) {
            int kind = g[ends[freed] % 131072];
            below[freed] = head[kind];
            head[kind] = freed++;
        }
        while (washed < n && ends[washed] / 131072 + c <= s[i]) {
            if (!taken[washed]) common++;
            washed++;
        }
        int top = head[g[i]];
        if (top >= washed) {
            taken[top] = 1;
            head[g[i]] = below[top];
        } else if (common > 0) {
            common--;
        } else {
            counters++;
        }
    }
    free(starts);
    free(ends);
    free(head);
    free(below);
    free(taken);
    return counters;
}

int main(void) {
    int n, c;
    if (scanf("%d %d", &n, &c) != 2) return 0;
    int* s = malloc(n * sizeof(int));
    int* e = malloc(n * sizeof(int));
    int* g = malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d %d", &s[i], &e[i], &g[i]);
    printf("%d\n", fewest_counters(n, c, s, e, g));
    return 0;
}
