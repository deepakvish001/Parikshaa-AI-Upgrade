#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* tracks holds u v w three at a time, yards from 1. Return the smallest loaded kilometres. */
long long loaded_km(int n, int k, const int* extra, const int* tracks) {
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* next = (int*)malloc(2 * n * sizeof(int));
    int* to = (int*)malloc(2 * n * sizeof(int));
    int* length = (int*)malloc(2 * n * sizeof(int));
    int* up = (int*)calloc(n + 1, sizeof(int));
    int* cost = (int*)calloc(n + 1, sizeof(int));
    int* order = (int*)malloc(n * sizeof(int));
    long long* side = (long long*)calloc(n + 1, sizeof(long long));
    for (int i = 0; i <= n; i++) head[i] = -1;
    int edges = 0;
    for (int i = 0; i < n - 1; i++) {
        int u = tracks[3 * i], v = tracks[3 * i + 1], w = tracks[3 * i + 2];
        to[edges] = v; length[edges] = w; next[edges] = head[u]; head[u] = edges++;
        to[edges] = u; length[edges] = w; next[edges] = head[v]; head[v] = edges++;
    }
    order[0] = 1;
    int size = 1;
    for (int i = 0; i < size; i++) {
        int x = order[i];
        for (int e = head[x]; e >= 0; e = next[e]) {
            if (to[e] != up[x]) {
                up[to[e]] = x;
                cost[to[e]] = length[e];
                order[size++] = to[e];
            }
        }
    }
    for (int i = 0; i < n; i++) side[i + 1] = extra[i];
    long long total = 0;
    for (int i = n - 1; i > 0; i--) {
        int x = order[i];
        long long trips = (llabs(side[x]) + k - 1) / k;
        total += trips * cost[x];
        side[up[x]] += side[x];
    }
    free(head); free(next); free(to); free(length);
    free(up); free(cost); free(order); free(side);
    return total;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* extra = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &extra[i]);
    int* tracks = (int*)malloc(3 * n * sizeof(int));
    for (int i = 0; i < 3 * (n - 1); i++) scanf("%d", &tracks[i]);
    printf("%lld\n", loaded_km(n, k, extra, tracks));
    free(extra);
    free(tracks);
    return 0;
}
