#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Fill u and v with n - 1 tracks and return 1, or return 0 when there is no plan. */
int build_line(int n, int D, int L, int* u, int* v) {
    int extra = n - D - 1, branches = L - 2, half = D / 2;
    if (branches > extra || (long long)branches * half < extra) return 0;
    int count = 0;
    for (int s = 1; s <= D; s++) {
        u[count] = s;
        v[count++] = s + 1;
    }
    int node = D + 1;
    for (int i = 0; i < branches; i++) {
        int length = extra / branches + (i < extra % branches ? 1 : 0);
        int at = half + 1;
        for (int j = 0; j < length; j++) {
            node++;
            u[count] = at;
            v[count++] = node;
            at = node;
        }
    }
    return 1;
}

int main(void) {
    int n, D, L;
    if (scanf("%d %d %d", &n, &D, &L) != 3) return 0;
    int* u = (int*)malloc(n * sizeof(int));
    int* v = (int*)malloc(n * sizeof(int));
    if (build_line(n, D, L, u, v)) {
        for (int i = 0; i < n - 1; i++) printf("%d %d\n", u[i], v[i]);
    } else {
        printf("-1\n");
    }
    free(u);
    free(v);
    return 0;
}
