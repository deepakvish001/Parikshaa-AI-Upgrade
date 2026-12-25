#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* p[i] is the right shelf of the parcel on shelf i, for i = 1..n. */
int min_swaps(int n, int k, const int* p) {
    char* done = (char*)calloc(n + 1, 1);
    int* rings = (int*)calloc(n + 1, sizeof(int));
    for (int start = 1; start <= n; start++) {
        if (done[start]) continue;
        int length = 0;
        for (int at = start; !done[at]; at = p[at]) {
            done[at] = 1;
            length++;
        }
        rings[length]++;
    }
    int need = k - rings[1], swaps = 0;
    for (int length = 2; length <= n; length++) {
        for (int r = 0; r < rings[length] && need > 0; r++) {
            swaps += need >= length ? length - 1 : need;
            need -= length;
        }
    }
    free(done);
    free(rings);
    return swaps;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* p = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &p[i]);
    printf("%d\n", min_swaps(n, k, p));
    free(p);
    return 0;
}
