#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int common(int a, int b) {
    while (b) { int t = a % b; a = b; b = t; }
    return a;
}

static int by_value(const void* p, const void* q) {
    int a = *(const int*)p, b = *(const int*)q;
    return (a > b) - (a < b);
}

/* Return the largest G that fits at least n - 1 posts. May reorder a. */
int largest_gap(int n, int* a) {
    qsort(a, n, sizeof(int), by_value);
    int* left = (int*)calloc(n, sizeof(int));
    int* right = (int*)calloc(n, sizeof(int));
    for (int i = 1; i < n; i++) left[i] = common(left[i - 1], a[i] - a[i - 1]);
    for (int i = n - 2; i >= 0; i--) right[i] = common(right[i + 1], a[i + 1] - a[i]);
    int best = 0;
    for (int i = 0; i < n; i++) {
        int g;
        if (i == 0) g = right[1];
        else if (i == n - 1) g = left[n - 2];
        else g = common(common(left[i - 1], right[i + 1]), a[i + 1] - a[i - 1]);
        if (g > best) best = g;
    }
    free(left);
    free(right);
    return best;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* x = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &x[i]);
    printf("%d\n", largest_gap(n, x));
    free(x);
    return 0;
}
