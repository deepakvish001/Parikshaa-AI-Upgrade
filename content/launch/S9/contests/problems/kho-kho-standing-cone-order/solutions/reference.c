#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* a, const void* b) {
    int x = *(const int*)a, y = *(const int*)b;
    return (x > y) - (x < y);
}

/* flips holds l, r for each run. Writes one square (or -1) per question into answers. */
void standing_cones(int n, const int* flips, int q, const int* asks, int* answers) {
    int* points = (int*)malloc(2 * n * sizeof(int));
    for (int i = 0; i < n; i++) {
        points[2 * i] = flips[2 * i];
        points[2 * i + 1] = flips[2 * i + 1] + 1;
    }
    qsort(points, 2 * n, sizeof(int), by_value);
    long long* total = (long long*)calloc(n + 1, sizeof(long long));
    for (int i = 0; i < n; i++) total[i + 1] = total[i] + points[2 * i + 1] - points[2 * i];
    for (int j = 0; j < q; j++) {
        int k = asks[j];
        int lo = 0, hi = n;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (total[mid + 1] >= k) hi = mid;
            else lo = mid + 1;
        }
        answers[j] = lo < n ? (int)(points[2 * lo] + k - total[lo] - 1) : -1;
    }
    free(points);
    free(total);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* flips = (int*)malloc(2 * n * sizeof(int));
    for (int i = 0; i < 2 * n; i++) scanf("%d", &flips[i]);
    int* asks = (int*)malloc(q * sizeof(int));
    int* answers = (int*)malloc(q * sizeof(int));
    for (int i = 0; i < q; i++) scanf("%d", &asks[i]);
    standing_cones(n, flips, q, asks, answers);
    for (int i = 0; i < q; i++) printf("%d ", answers[i]);
    printf("\n");
    free(flips);
    free(asks);
    free(answers);
    return 0;
}
