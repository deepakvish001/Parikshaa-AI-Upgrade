#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* a, const void* b) {
    return *(const int*)a - *(const int*)b;
}
/* coach[i] is the number on the i-th coach from the front. Writes the smallest order into order. */
void smallest_order(int n, const int* coach, int* order) {
    memcpy(order, coach, n * sizeof(int));
    if (n < 3) return;
    qsort(order, n, sizeof(int), by_value);
    for (int i = 1; i < n; i++) {
        if (order[i] == order[i - 1]) return;
    }
    char* seen = (char*)calloc(n, 1);
    int cycles = 0;
    for (int start = 0; start < n; start++) {
        if (seen[start]) continue;
        cycles++;
        for (int at = start; !seen[at];) {
            seen[at] = 1;
            at = (int)((int*)bsearch(&coach[at], order, n, sizeof(int), by_value) - order);
        }
    }
    if ((n - cycles) % 2 == 1) {
        int t = order[n - 2];
        order[n - 2] = order[n - 1];
        order[n - 1] = t;
    }
    free(seen);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* coach = (int*)malloc(n * sizeof(int));
    int* order = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &coach[i]);
    smallest_order(n, coach, order);
    for (int i = 0; i < n; i++) printf("%d%c", order[i], i + 1 < n ? ' ' : '\n');
    free(coach);
    free(order);
    return 0;
}
