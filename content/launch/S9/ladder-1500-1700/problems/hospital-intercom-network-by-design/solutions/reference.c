#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Writes the cables into u and v and returns how many there are, 0 if it cannot be done. */
int build_network(int n, int d, int l, int* u, int* v) {
    long long extra = l - 2, spare = n - d - 1, reach = d / 2;
    if (extra < 0 || spare < extra || spare > extra * reach) return 0;
    int m = 0;
    for (int i = 1; i <= d; i++) {
        u[m] = i;
        v[m++] = i + 1;
    }
    int middle = reach + 1, room = d + 2;
    for (int branch = 0; branch < extra; branch++) {
        long long length = spare - (extra - branch - 1);
        if (length > reach) length = reach;
        spare -= length;
        int last = middle;
        for (int s = 0; s < length; s++) {
            u[m] = last;
            v[m++] = room;
            last = room;
            room++;
        }
    }
    return m;
}

int main(void) {
    int n, d, l;
    if (scanf("%d %d %d", &n, &d, &l) != 3) return 0;
    int* u = (int*)malloc(n * sizeof(int));
    int* v = (int*)malloc(n * sizeof(int));
    int m = build_network(n, d, l, u, v);
    if (m == 0) printf("-1\n");
    for (int i = 0; i < m; i++) printf("%d %d\n", u[i], v[i]);
    free(u);
    free(v);
    return 0;
}
