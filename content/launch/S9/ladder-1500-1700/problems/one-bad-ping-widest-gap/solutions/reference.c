#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int common(int a, int b) {
    while (b) {
        int r = a % b;
        a = b;
        b = r;
    }
    return a;
}

int widest_gap(int n, const int* t) {
    int* after = (int*)calloc(n + 1, sizeof(int));
    for (int i = n - 1; i > 0; i--) after[i] = common(after[i + 1], abs(t[i] - t[0]));
    int first = 0;
    for (int i = 2; i < n; i++) first = common(first, abs(t[i] - t[1]));
    int best = first, before = 0;
    for (int i = 1; i < n && best > 0; i++) {
        int g = common(before, after[i + 1]);
        if (g == 0) best = 0;
        else if (g > best) best = g;
        before = common(before, abs(t[i] - t[0]));
    }
    free(after);
    return best;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* t = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &t[i]);
    printf("%d\n", widest_gap(n, t));
    free(t);
    return 0;
}
