#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int heap[40005], held = 0;

static void add(int x) {
    int i = held++;
    while (i > 0 && heap[(i - 1) / 2] < x) {
        heap[i] = heap[(i - 1) / 2];
        i = (i - 1) / 2;
    }
    heap[i] = x;
}

static int take(void) {
    int top = heap[0], x = heap[--held], i = 0;
    while (2 * i + 1 < held) {
        int c = 2 * i + 1;
        if (c + 1 < held && heap[c + 1] > heap[c]) c++;
        if (heap[c] <= x) break;
        heap[i] = heap[c];
        i = c;
    }
    heap[i] = x;
    return top;
}

static int by_start(const void* a, const void* b) {
    return ((const int*)a)[0] - ((const int*)b)[0];
}

/* blocks[2*i] and blocks[2*i+1] are the first and last hour of nurse i. */
int fewest_nurses(int m, const int* need, int n, int* blocks) {
    qsort(blocks, n, 2 * sizeof(int), by_start);
    int* leaving = (int*)calloc(m + 2, sizeof(int));
    int on = 0, called = 0, next = 0;
    for (int h = 1; h <= m; h++) {
        while (next < n && blocks[2 * next] == h) add(blocks[2 * next++ + 1]);
        on -= leaving[h];
        while (on < need[h - 1]) {
            if (held == 0 || heap[0] < h) return -1;
            int end = take();
            leaving[end + 1]++;
            on++;
            called++;
        }
    }
    free(leaving);
    return called;
}

int main(void) {
    int m, n;
    if (scanf("%d %d", &m, &n) != 2) return 0;
    int* need = (int*)malloc(m * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d", &need[i]);
    int* blocks = (int*)malloc(2 * n * sizeof(int));
    for (int i = 0; i < 2 * n; i++) scanf("%d", &blocks[i]);
    printf("%d\n", fewest_nurses(m, need, n, blocks));
    free(need);
    free(blocks);
    return 0;
}
