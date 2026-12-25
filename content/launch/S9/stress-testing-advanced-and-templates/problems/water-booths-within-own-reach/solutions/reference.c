#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* d[i] belongs to station i + 1; track j joins u[j] and v[j]. Return the fewest new booths. */
int fewest_booths(int n, const int* d, int e, const int* built, const int* u, const int* v) {
    enum { LIMIT = 30001 };
    const int far = 1000000000;
    static int head[LIMIT], link[2 * LIMIT], to[2 * LIMIT], parent[LIMIT], order[LIMIT], need[LIMIT], have[LIMIT];
    int size = 0;
    for (int j = 0; j < n - 1; j++) {
        to[++size] = v[j];
        link[size] = head[u[j]];
        head[u[j]] = size;
        to[++size] = u[j];
        link[size] = head[v[j]];
        head[v[j]] = size;
    }
    order[0] = 1;
    for (int i = 0, end = 1; i < end; i++) {
        int x = order[i];
        for (int k = head[x]; k > 0; k = link[k])
            if (to[k] != parent[x]) {
                parent[to[k]] = x;
                order[end++] = to[k];
            }
    }
    for (int i = 1; i <= n; i++) need[i] = d[i - 1], have[i] = far;
    for (int i = 0; i < e; i++) have[built[i]] = 0;
    int booths = 0;
    for (int i = n - 1; i >= 0; i--) {
        int x = order[i];
        if (have[x] <= need[x]) {
            need[x] = far;
        } else if (need[x] == 0) {
            booths++;
            have[x] = 0;
            need[x] = far;
        }
        int p = parent[x];
        if (p > 0) {
            if (need[x] - 1 < need[p]) need[p] = need[x] - 1;
            if (have[x] + 1 < have[p]) have[p] = have[x] + 1;
        }
    }
    if (need[1] <= n) booths++;
    return booths;
}

int main(void) {
    static int d[30000], built[30000], u[30000], v[30000];
    int n, e;
    if (scanf("%d %d", &n, &e) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &d[i]);
    for (int i = 0; i < e; i++) scanf("%d", &built[i]);
    for (int j = 0; j < n - 1; j++) scanf("%d %d", &u[j], &v[j]);
    printf("%d\n", fewest_booths(n, d, e, built, u, v));
    return 0;
}
