#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int cmp_pair(const void* a, const void* b) {
    const int* x = (const int*)a;
    const int* y = (const int*)b;
    return (x[0] > y[0]) - (x[0] < y[0]);
}

static int covered(int x, const int* starts, const int* ends, const int* before, int size) {
    int lo = 0, hi = size;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (starts[mid] <= x) lo = mid + 1;
        else hi = mid;
    }
    int i = lo - 1;
    if (i < 0) return 0;
    return before[i] + (x < ends[i] ? x : ends[i]) - starts[i] + 1;
}
/* parcels[i] = {l, r}, queries[j] = {a, b}. Write the answers into answers. */
void free_slots(int n, int (*parcels)[2], int q, int (*queries)[2], int* answers) {
    qsort(parcels, n, sizeof(*parcels), cmp_pair);
    int* starts = (int*)malloc(n * sizeof(int));
    int* ends = (int*)malloc(n * sizeof(int));
    int* before = (int*)malloc(n * sizeof(int));
    int size = 0, total = 0;
    for (int i = 0; i < n; i++) {
        int l = parcels[i][0], r = parcels[i][1];
        if (size > 0 && l <= ends[size - 1] + 1) {
            if (r > ends[size - 1]) {
                total += r - ends[size - 1];
                ends[size - 1] = r;
            }
        } else {
            starts[size] = l;
            ends[size] = r;
            before[size++] = total;
            total += r - l + 1;
        }
    }
    for (int j = 0; j < q; j++) {
        int a = queries[j][0], b = queries[j][1];
        answers[j] = b - a + 1 - (covered(b, starts, ends, before, size) - covered(a - 1, starts, ends, before, size));
    }
    free(starts);
    free(ends);
    free(before);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int (*parcels)[2] = malloc(n * sizeof(*parcels));
    int (*queries)[2] = malloc(q * sizeof(*queries));
    int* answers = (int*)malloc(q * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d", &parcels[i][0], &parcels[i][1]);
    for (int i = 0; i < q; i++) scanf("%d %d", &queries[i][0], &queries[i][1]);
    free_slots(n, parcels, q, queries, answers);
    for (int i = 0; i < q; i++) printf("%d\n", answers[i]);
    return 0;
}
