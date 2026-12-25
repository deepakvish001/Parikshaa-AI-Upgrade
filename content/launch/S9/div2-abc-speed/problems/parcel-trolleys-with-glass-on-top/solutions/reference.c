#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Parcels are loaded in order. glass[i] is '1' or '0'. Returns the trolleys needed, or -1. */
int trolleys_needed(long long W, int c, int n, const long long* weight, const char* glass) {
    int used = 0, items = 0, closed = 1;
    long long load = 0;
    for (int i = 0; i < n; i++) {
        long long w = weight[i];
        if (w > W) return -1;
        if (closed || load + w > W || items == c) {
            used++;
            load = 0;
            items = 0;
        }
        load += w;
        items++;
        closed = glass[i] == '1';
    }
    return used;
}

int main(void) {
    int n, c;
    long long W;
    if (scanf("%d %lld %d", &n, &W, &c) != 3) return 0;
    long long* weight = (long long*)malloc((size_t)n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld", &weight[i]);
    char* glass = (char*)malloc((size_t)n + 1);
    scanf("%s", glass);
    printf("%d\n", trolleys_needed(W, c, n, weight, glass));
    free(weight);
    free(glass);
    return 0;
}
