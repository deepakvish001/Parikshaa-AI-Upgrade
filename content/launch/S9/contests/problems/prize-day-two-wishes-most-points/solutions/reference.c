#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { int w, a, b; } Athlete;
static int by_points(const void* p, const void* q) { return ((const Athlete*)q)->w - ((const Athlete*)p)->w; }
static int find_root(int* parent, int u) { while (parent[u] != u) u = parent[u] = parent[parent[u]]; return u; }
/* Athlete i has w[i] points and accepts prize a[i] or b[i] (1..m). Return the best total. */
long long best_points(int n, int m, const int* w, const int* a, const int* b) {
    Athlete* list = (Athlete*)malloc(n * sizeof(Athlete));
    for (int i = 0; i < n; i++) {
        list[i].w = w[i];
        list[i].a = a[i];
        list[i].b = b[i];
    }
    qsort(list, n, sizeof(Athlete), by_points);
    int* parent = (int*)malloc((m + 1) * sizeof(int));
    char* full = (char*)calloc(m + 1, 1);
    for (int u = 0; u <= m; u++) parent[u] = u;
    long long total = 0;
    for (int i = 0; i < n; i++) {
        int u = find_root(parent, list[i].a);
        int v = find_root(parent, list[i].b);
        if (u == v && !full[u]) {
            full[u] = 1;
            total += list[i].w;
        } else if (u != v && !(full[u] && full[v])) {
            parent[u] = v;
            full[v] = full[u] || full[v];
            total += list[i].w;
        }
    }
    free(list);
    free(parent);
    free(full);
    return total;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* w = (int*)malloc(n * sizeof(int));
    int* a = (int*)malloc(n * sizeof(int));
    int* b = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d %d", &w[i], &a[i], &b[i]);
    printf("%lld\n", best_points(n, m, w, a, b));
    free(w);
    free(a);
    free(b);
    return 0;
}
