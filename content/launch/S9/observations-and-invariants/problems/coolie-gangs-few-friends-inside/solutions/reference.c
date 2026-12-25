#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Friend pair i is (us[i], vs[i]), coolies counted from 1. Write the n gangs, each from 1 to k, into gang. */
void make_gangs(int n, int k, int m, const int* us, const int* vs, int* gang) {
    int* head = (int*)malloc(n * sizeof(int));
    int* next = (int*)malloc((2 * m + 1) * sizeof(int));
    int* to = (int*)malloc((2 * m + 1) * sizeof(int));
    int* deg = (int*)calloc(n, sizeof(int));
    int* same = (int*)malloc(n * sizeof(int));
    int* tally = (int*)malloc((n + 1) * sizeof(int));
    int* todo = (int*)malloc((n + 2 * m + 5) * sizeof(int));
    char* queued = (char*)calloc(n, 1);
    for (int i = 0; i < n; i++) head[i] = -1;
    for (int i = 0; i < 2 * m; i++) {
        int a = (i < m ? us[i] : vs[i - m]) - 1;
        int b = (i < m ? vs[i] : us[i - m]) - 1;
        to[i] = b;
        next[i] = head[a];
        head[a] = i;
        deg[a]++;
    }
    int top = 0;
    for (int i = 0; i < n; i++) {
        gang[i] = 0;
        same[i] = deg[i];
        todo[top++] = i;
        queued[i] = 1;
    }
    while (top > 0) {
        int v = todo[--top];
        queued[v] = 0;
        if (same[v] <= deg[v] / k) continue;
        int size = deg[v] + 1 < k ? deg[v] + 1 : k;
        for (int g = 0; g < size; g++) tally[g] = 0;
        for (int e = head[v]; e >= 0; e = next[e])
            if (gang[to[e]] < size) tally[gang[to[e]]]++;
        int old = gang[v], now = 0;
        for (int g = 1; g < size; g++)
            if (tally[g] < tally[now]) now = g;
        gang[v] = now;
        same[v] = tally[now];
        for (int e = head[v]; e >= 0; e = next[e]) {
            int u = to[e];
            if (gang[u] == old) same[u]--;
            else if (gang[u] == now) {
                same[u]++;
                if (same[u] > deg[u] / k && !queued[u]) {
                    todo[top++] = u;
                    queued[u] = 1;
                }
            }
        }
    }
    for (int i = 0; i < n; i++) gang[i]++;
    free(head), free(next), free(to), free(deg), free(same), free(tally), free(todo), free(queued);
}

int main(void) {
    int n, m, k;
    if (scanf("%d %d %d", &n, &m, &k) != 3) return 0;
    int* us = (int*)calloc(m + 1, sizeof(int));
    int* vs = (int*)calloc(m + 1, sizeof(int));
    int* gang = (int*)calloc(n, sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d", &us[i], &vs[i]);
    make_gangs(n, k, m, us, vs, gang);
    for (int i = 0; i < n; i++) printf("%d%c", gang[i], i + 1 < n ? ' ' : '\n');
    free(us), free(vs), free(gang);
    return 0;
}
