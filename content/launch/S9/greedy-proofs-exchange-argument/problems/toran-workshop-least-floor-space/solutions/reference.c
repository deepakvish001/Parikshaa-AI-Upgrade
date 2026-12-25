#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int parent, size;
    long long peak;
} Part;

static int by_rule(const void* x, const void* y) {
    const Part* a = x;
    const Part* b = y;
    if (a->parent != b->parent) return a->parent - b->parent;
    long long p = a->peak - a->size, q = b->peak - b->size;
    return (p < q) - (p > q);
}

long long least_floor(int n, const int* parent, const int* s) {
    /* depth by depth, deepest first: the parts of one depth are sorted by parent and rule */
    int* depth = calloc(n + 1, sizeof(int));
    int* start = calloc(n + 2, sizeof(int));
    int* order = malloc(n * sizeof(int));
    for (int v = 2; v <= n; v++) depth[v] = depth[parent[v]] + 1;
    for (int v = 1; v <= n; v++) start[depth[v] + 1]++;
    for (int k = 1; k <= n; k++) start[k] += start[k - 1];
    int* at = malloc((n + 1) * sizeof(int));
    for (int k = 0; k <= n; k++) at[k] = start[k];
    for (int v = 1; v <= n; v++) order[at[depth[v]]++] = v;
    long long* held = calloc(n + 1, sizeof(long long));
    long long* high = calloc(n + 1, sizeof(long long));
    Part* level = malloc(n * sizeof(Part));
    for (int k = n - 1; k >= 1; k--) {
        int count = start[k + 1] - start[k];
        for (int i = 0; i < count; i++) {
            int v = order[start[k] + i];
            level[i].parent = parent[v];
            level[i].size = s[v];
            level[i].peak = high[v] > held[v] + s[v] ? high[v] : held[v] + s[v];
        }
        qsort(level, count, sizeof(Part), by_rule);
        for (int i = 0; i < count; i++) {
            int p = level[i].parent;
            if (held[p] + level[i].peak > high[p]) high[p] = held[p] + level[i].peak;
            held[p] += level[i].size;
        }
    }
    long long answer = high[1] > held[1] + s[1] ? high[1] : held[1] + s[1];
    free(depth);
    free(start);
    free(order);
    free(at);
    free(held);
    free(high);
    free(level);
    return answer;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* s = calloc(n + 1, sizeof(int));
    int* parent = calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &s[i]);
    for (int i = 2; i <= n; i++) scanf("%d", &parent[i]);
    printf("%lld\n", least_floor(n, parent, s));
    return 0;
}
