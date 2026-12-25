#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* a[i], b[i] are the two recipes of pair i. Writes q step counts into out. */
void tree_distance(int q, const int* a, const int* b, int* out) {
    const int top = 1000000;
    int* spf = (int*)calloc(top + 1, sizeof(int));
    for (int p = 2; p <= top; p++) {
        if (spf[p]) continue;
        for (int m = p; m <= top; m += p) {
            if (!spf[m]) spf[m] = p;
        }
    }
    for (int i = 0; i < q; i++) {
        int first[32], second[32];
        int n = 0, m = 0, same = 0;
        for (int x = a[i]; x > 1; x /= spf[x]) first[n++] = spf[x];
        for (int x = b[i]; x > 1; x /= spf[x]) second[m++] = spf[x];
        while (same < n && same < m && first[n - 1 - same] == second[m - 1 - same]) same++;
        out[i] = n + m - 2 * same;
    }
    free(spf);
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    int* a = (int*)calloc(q, sizeof(int));
    int* b = (int*)calloc(q, sizeof(int));
    int* out = (int*)calloc(q, sizeof(int));
    for (int i = 0; i < q; i++) scanf("%d %d", &a[i], &b[i]);
    tree_distance(q, a, b, out);
    for (int i = 0; i < q; i++) printf("%d\n", out[i]);
    free(a);
    free(b);
    free(out);
    return 0;
}
