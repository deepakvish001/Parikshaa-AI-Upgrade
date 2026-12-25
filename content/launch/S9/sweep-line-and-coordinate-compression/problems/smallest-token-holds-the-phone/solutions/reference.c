#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int cmp_pair(const void* a, const void* b) {
    const int* x = (const int*)a;
    const int* y = (const int*)b;
    return (x[0] > y[0]) - (x[0] < y[0]);
}

static void heap_push(int* h, int* size, int v) {
    int i = (*size)++;
    while (i > 0 && h[(i - 1) / 2] > v) {
        h[i] = h[(i - 1) / 2];
        i = (i - 1) / 2;
    }
    h[i] = v;
}

static void heap_pop(int* h, int* size) {
    int v = h[--(*size)], i = 0;
    while (2 * i + 1 < *size) {
        int child = 2 * i + 1;
        if (child + 1 < *size && h[child + 1] < h[child]) child++;
        if (h[child] >= v) break;
        h[i] = h[child];
        i = child;
    }
    h[i] = v;
}
/* l[i], r[i] are the visit of token i + 1. Write the minutes of every token into held. */
void phone_minutes(int n, const int* l, const int* r, int* held) {
    int* moments = (int*)malloc(4 * n * sizeof(int));
    int (*order)[2] = malloc(n * sizeof(*order));
    for (int i = 0; i < n; i++) {
        moments[4 * i] = l[i], moments[4 * i + 1] = 0;
        moments[4 * i + 2] = r[i], moments[4 * i + 3] = 0;
        order[i][0] = l[i], order[i][1] = i;
        held[i] = 0;
    }
    qsort(moments, 2 * n, 2 * sizeof(int), cmp_pair);
    qsort(order, n, sizeof(*order), cmp_pair);
    int* heap = (int*)malloc(n * sizeof(int));
    int size = 0, taken = 0;
    for (int k = 0; k + 1 < 2 * n; k++) {
        int now = moments[2 * k], after = moments[2 * k + 2];
        if (after == now) continue;
        while (taken < n && order[taken][0] <= now) heap_push(heap, &size, order[taken++][1]);
        while (size > 0 && r[heap[0]] <= now) heap_pop(heap, &size);
        if (size > 0) held[heap[0]] += after - now;
    }
    free(moments);
    free(order);
    free(heap);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* l = (int*)malloc(n * sizeof(int));
    int* r = (int*)malloc(n * sizeof(int));
    int* held = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d", &l[i], &r[i]);
    phone_minutes(n, l, r, held);
    for (int i = 0; i < n; i++) printf("%d%c", held[i], i + 1 < n ? ' ' : '\n');
    return 0;
}
