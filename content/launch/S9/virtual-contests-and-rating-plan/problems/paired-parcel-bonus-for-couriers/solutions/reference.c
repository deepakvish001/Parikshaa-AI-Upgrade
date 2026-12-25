#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int find_root(int* parent, int v) {
    while (parent[v] != v) v = parent[v] = parent[parent[v]];
    return v;
}

/* Parcel j goes to courier a[j] or b[j]. Returns the most bonuses. */
int happy_couriers(int n, int m, const int* a, const int* b) {
    int* parent = (int*)calloc(n + 1, sizeof(int));
    int* odd = (int*)calloc(n + 1, sizeof(int));
    for (int v = 0; v <= n; v++) parent[v] = v;
    for (int j = 0; j < m; j++) {
        int x = find_root(parent, a[j]), y = find_root(parent, b[j]);
        parent[x] = y;
    }
    for (int j = 0; j < m; j++) odd[find_root(parent, a[j])] ^= 1;
    int happy = n;
    for (int v = 1; v <= n; v++) happy -= odd[v];
    free(parent);
    free(odd);
    return happy;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* a = (int*)calloc(m + 1, sizeof(int));
    int* b = (int*)calloc(m + 1, sizeof(int));
    for (int j = 0; j < m; j++) scanf("%d %d", &a[j], &b[j]);
    printf("%d\n", happy_couriers(n, m, a, b));
    free(a);
    free(b);
    return 0;
}
