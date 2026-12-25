#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { int u, v, f; } Vendor;

static int by_fee(const void* x, const void* y) {
    int a = ((const Vendor*)x)->f, b = ((const Vendor*)y)->f;
    return (a < b) - (a > b);
}

static int find_root(int* parent, int x) {
    while (parent[x] != x) x = parent[x] = parent[parent[x]];
    return x;
}

/* vendor j is willing to take u[j] or v[j] for fee f[j]. Return the largest total fee. */
long long best_fees(int n, int m, const int* u, const int* v, const int* f) {
    static Vendor list[40000];
    static int parent[30001];
    static char cycle[30001];
    for (int j = 0; j < m; j++) list[j] = (Vendor){u[j], v[j], f[j]};
    qsort(list, m, sizeof(Vendor), by_fee);
    for (int i = 0; i <= n; i++) parent[i] = i, cycle[i] = 0;
    long long total = 0;
    for (int j = 0; j < m; j++) {
        int a = find_root(parent, list[j].u), b = find_root(parent, list[j].v);
        if (a == b) {
            if (!cycle[a]) {
                cycle[a] = 1;
                total += list[j].f;
            }
        } else if (!(cycle[a] && cycle[b])) {
            parent[a] = b;
            cycle[b] |= cycle[a];
            total += list[j].f;
        }
    }
    return total;
}

int main(void) {
    static int u[40000], v[40000], f[40000];
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int j = 0; j < m; j++) scanf("%d %d %d", &u[j], &v[j], &f[j]);
    printf("%lld\n", best_fees(n, m, u, v, f));
    return 0;
}
