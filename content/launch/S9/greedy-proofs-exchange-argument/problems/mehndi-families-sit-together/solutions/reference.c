#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { long long minutes, points; int family, t, w; } Guest;
static int by_order(const void* p, const void* q) {
    const Guest* a = (const Guest*)p;
    const Guest* b = (const Guest*)q;
    long long x = a->minutes * b->points, y = b->minutes * a->points;
    if (x != y) return x < y ? -1 : 1;
    if (a->family != b->family) return a->family - b->family;
    return a->t * b->w - b->t * a->w;
}
/* guest i: family f[i], minutes t[i], points per minute w[i]; n guests. Return the smallest total. */
long long least_grumble(int n, const int* f, const int* t, const int* w) {
    long long* minutes = (long long*)calloc(n + 1, sizeof(long long));
    long long* points = (long long*)calloc(n + 1, sizeof(long long));
    Guest* g = (Guest*)malloc(n * sizeof(Guest));
    for (int i = 0; i < n; i++) minutes[f[i]] += t[i], points[f[i]] += w[i];
    for (int i = 0; i < n; i++) {
        g[i].minutes = minutes[f[i]];
        g[i].points = points[f[i]];
        g[i].family = f[i];
        g[i].t = t[i];
        g[i].w = w[i];
    }
    qsort(g, n, sizeof(Guest), by_order);
    long long now = 0, total = 0;
    for (int i = 0; i < n; i++) {
        now += g[i].t;
        total += g[i].w * now;
    }
    free(minutes);
    free(points);
    free(g);
    return total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* f = (int*)malloc(n * sizeof(int));
    int* t = (int*)malloc(n * sizeof(int));
    int* w = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d %d", &f[i], &t[i], &w[i]);
    printf("%lld\n", least_grumble(n, f, t, w));
    free(f); free(t); free(w);
    return 0;
}
