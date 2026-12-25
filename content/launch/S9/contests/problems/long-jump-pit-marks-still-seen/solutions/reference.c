#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_start(const void* a, const void* b) {
    const int* u = (const int*)a;
    const int* v = (const int*)b;
    if (u[0] != v[0]) return u[0] - v[0];
    return u[1] - v[1];
}
/* x[i] is the first cell of the mark of jump i. Write the visible cells of every jump into answer. */
void visible_cells(int n, int w, const int* x, long long* answer) {
    static int order[100005][2], before[100005], after[100005];
    for (int i = 0; i < n; i++) {
        order[i][0] = x[i];
        order[i][1] = i;
        before[i] = -1;
        after[i] = -1;
    }
    qsort(order, n, sizeof(order[0]), by_start);
    for (int k = 1; k < n; k++) {
        before[order[k][1]] = order[k - 1][1];
        after[order[k - 1][1]] = order[k][1];
    }
    for (int i = 0; i < n; i++) {
        long long low = x[i], high = (long long)x[i] + w;
        int p = before[i], s = after[i];
        if (p >= 0 && (long long)x[p] + w > low) low = (long long)x[p] + w;
        if (s >= 0 && x[s] < high) high = x[s];
        answer[i] = high > low ? high - low : 0;
        if (p >= 0) after[p] = s;
        if (s >= 0) before[s] = p;
    }
}

int main(void) {
    static int x[100005];
    static long long answer[100005];
    int n, w;
    if (scanf("%d %d", &n, &w) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &x[i]);
    visible_cells(n, w, x, answer);
    for (int i = 0; i < n; i++) printf("%lld%c", answer[i], i + 1 < n ? ' ' : '\n');
    return 0;
}
