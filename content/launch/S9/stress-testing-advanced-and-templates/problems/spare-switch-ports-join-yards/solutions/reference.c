#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int find_root(int* parent, int x) {
    while (parent[x] != x) x = parent[x] = parent[parent[x]];
    return x;
}

/* q[i] is the spare ports of junction i + 1; track j joins u[j] and v[j]. Return the fewest groups. */
int fewest_groups(int n, const long long* q, int m, const int* u, const int* v) {
    static int parent[30001];
    static long long ports[30001];
    for (int i = 0; i <= n; i++) parent[i] = i, ports[i] = 0;
    for (int j = 0; j < m; j++) {
        int a = find_root(parent, u[j]), b = find_root(parent, v[j]);
        if (a != b) parent[a] = b;
    }
    for (int i = 1; i <= n; i++) ports[find_root(parent, i)] += q[i - 1];
    int groups = 0, useful = 0;
    long long total = 0;
    for (int i = 1; i <= n; i++) {
        if (find_root(parent, i) != i) continue;
        groups++;
        if (ports[i] > 0) {
            useful++;
            total += ports[i];
        }
    }
    long long merges = total / 2;
    if (merges > useful - 1) merges = useful - 1;
    if (merges < 0) merges = 0;
    return groups - (int)merges;
}

int main(void) {
    static long long q[30000];
    static int u[30000], v[30000];
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%lld", &q[i]);
    for (int j = 0; j < m; j++) scanf("%d %d", &u[j], &v[j]);
    printf("%d\n", fewest_groups(n, q, m, u, v));
    return 0;
}
