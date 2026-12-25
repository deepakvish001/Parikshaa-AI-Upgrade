#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* platform i has balance b[i] (b[0] is unused), bridge j joins u[j] and v[j]. Returns the count. */
int stuck_groups(int n, const long long* b, int m, const int* u, const int* v) {
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* to = (int*)malloc((2 * m + 1) * sizeof(int));
    int* next = (int*)malloc((2 * m + 1) * sizeof(int));
    for (int i = 0; i <= n; i++) head[i] = -1;
    for (int j = 0, e = 0; j < m; j++) {
        to[e] = v[j];
        next[e] = head[u[j]];
        head[u[j]] = e++;
        to[e] = u[j];
        next[e] = head[v[j]];
        head[v[j]] = e++;
    }
    int* colour = (int*)calloc(n + 1, sizeof(int));
    int* todo = (int*)malloc(n * sizeof(int));
    int stuck = 0;
    for (int start = 1; start <= n; start++) {
        if (colour[start]) continue;
        colour[start] = 1;
        int size = 0, two = 1;
        todo[size++] = start;
        long long diff = 0;
        while (size > 0) {
            int x = todo[--size];
            diff += colour[x] * b[x];
            for (int e = head[x]; e >= 0; e = next[e]) {
                int y = to[e];
                if (!colour[y]) {
                    colour[y] = -colour[x];
                    todo[size++] = y;
                } else if (colour[y] == colour[x]) {
                    two = 0;
                }
            }
        }
        if (two ? diff != 0 : diff % 2 != 0) stuck++;
    }
    free(head);
    free(to);
    free(next);
    free(colour);
    free(todo);
    return stuck;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    long long* b = (long long*)calloc(n + 1, sizeof(long long));
    for (int i = 1; i <= n; i++) scanf("%lld", &b[i]);
    int* u = (int*)malloc((m + 1) * sizeof(int));
    int* v = (int*)malloc((m + 1) * sizeof(int));
    for (int j = 0; j < m; j++) scanf("%d %d", &u[j], &v[j]);
    printf("%d\n", stuck_groups(n, b, m, u, v));
    free(b);
    free(u);
    free(v);
    return 0;
}
