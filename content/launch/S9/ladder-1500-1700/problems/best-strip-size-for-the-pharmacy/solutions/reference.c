#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the strip size and writes the total cost. */
int best_strip(int n, int h, const int* a, long long* total) {
    int top = 0;
    for (int i = 0; i < n; i++)
        if (a[i] > top) top = a[i];
    int* at_least = (int*)calloc(top + 2, sizeof(int));
    for (int i = 0; i < n; i++) at_least[a[i]]++;
    for (int v = top; v > 0; v--) at_least[v] += at_least[v + 1];
    int best_size = 0;
    long long best_cost = -1;
    for (int s = 1; s <= top; s++) {
        long long strips = 0;
        for (int v = 1; v <= top; v += s) strips += at_least[v];
        long long cost = strips * (s + h);
        if (best_cost < 0 || cost < best_cost) {
            best_size = s;
            best_cost = cost;
        }
    }
    free(at_least);
    *total = best_cost;
    return best_size;
}

int main(void) {
    int n, h;
    if (scanf("%d %d", &n, &h) != 2) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    long long total;
    int size = best_strip(n, h, a, &total);
    printf("%d %lld\n", size, total);
    free(a);
    return 0;
}
