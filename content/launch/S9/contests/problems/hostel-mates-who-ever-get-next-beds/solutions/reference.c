#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long key, pairs;
} Class;

static int by_key(const void* x, const void* y) {
    long long a = ((const Class*)x)->key, b = ((const Class*)y)->key;
    return a < b ? -1 : a > b;
}

long long neighbour_pairs(int n, const int* p) {
    int* cycle = (int*)malloc(n * sizeof(int));
    int* step = (int*)malloc(n * sizeof(int));
    int* size = (int*)malloc(n * sizeof(int));
    int cycles = 0;
    for (int i = 0; i < n; i++) cycle[i] = -1;
    for (int first = 0; first < n; first++) {
        if (cycle[first] >= 0) continue;
        int at = first, length = 0;
        while (cycle[at] < 0) {
            cycle[at] = cycles;
            step[at] = length++;
            at = p[at] - 1;
        }
        size[cycles++] = length;
    }
    Class* found = (Class*)malloc(n * sizeof(Class));
    int m = 0;
    for (int x = 0; x + 1 < n; x++) {
        int u = x, v = x + 1;
        if (cycle[u] > cycle[v]) {
            u = x + 1;
            v = x;
        }
        int a = cycle[u], b = cycle[v];
        long long d, pairs;
        if (a == b) {
            long long length = size[a];
            d = ((step[v] - step[u]) % length + length) % length;
            if (length - d < d) d = length - d;
            pairs = 2 * d == length ? length / 2 : length;
        } else {
            int g = size[a], h = size[b];
            while (h) {
                int rest = g % h;
                g = h;
                h = rest;
            }
            d = ((step[v] - step[u]) % g + g) % g;
            pairs = (long long)(size[a] / g) * size[b];
        }
        found[m].key = (a * 100000LL + b) * 100000LL + d;
        found[m].pairs = pairs;
        m++;
    }
    qsort(found, m, sizeof(Class), by_key);
    long long total = 0;
    for (int i = 0; i < m; i++)
        if (i == 0 || found[i].key != found[i - 1].key) total += found[i].pairs;
    free(cycle);
    free(step);
    free(size);
    free(found);
    return total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* p = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++)
        if (scanf("%d", &p[i]) != 1) return 0;
    printf("%lld\n", neighbour_pairs(n, p));
    free(p);
    return 0;
}
