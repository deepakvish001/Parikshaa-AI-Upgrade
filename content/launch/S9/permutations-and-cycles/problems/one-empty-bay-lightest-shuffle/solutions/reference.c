#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* p[i] is the label (0 = empty shelf) and w[i] the weight, for i = 1..n. */
long long least_effort(int n, const int* p, const int* w) {
    char* used = (char*)calloc(n + 1, 1);
    char* done = (char*)calloc(n + 1, 1);
    for (int i = 1; i <= n; i++) used[p[i]] = 1;
    int goal = 1;
    while (used[goal]) goal++;
    long long total = 0;
    int at = goal;
    done[at] = 1;
    while (p[at] != 0) {
        total += w[at];
        at = p[at];
        done[at] = 1;
    }
    for (int start = 1; start <= n; start++) {
        if (done[start] || p[start] == start) continue;
        int light = 1000000000;
        for (at = start; !done[at]; at = p[at]) {
            done[at] = 1;
            total += w[at];
            if (w[at] < light) light = w[at];
        }
        total += light;
    }
    free(used);
    free(done);
    return total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* p = (int*)calloc(n + 1, sizeof(int));
    int* w = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &p[i]);
    for (int i = 1; i <= n; i++) scanf("%d", &w[i]);
    printf("%lld\n", least_effort(n, p, w));
    free(p);
    free(w);
    return 0;
}
