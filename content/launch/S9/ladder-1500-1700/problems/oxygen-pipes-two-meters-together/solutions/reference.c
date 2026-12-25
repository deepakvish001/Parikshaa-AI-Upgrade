#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* pipes[2*j] and pipes[2*j+1] are the wards of pipe j, numbered from 1. */
int stuck_groups(int n, const long long* a, const long long* b, int m, const int* pipes) {
    int* head = (int*)malloc(n * sizeof(int));
    int* next = (int*)malloc((2 * m + 1) * sizeof(int));
    int* to = (int*)malloc((2 * m + 1) * sizeof(int));
    int* colour = (int*)calloc(n, sizeof(int));
    int* stack = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) head[i] = -1;
    for (int e = 0; e < 2 * m; e++) {
        int u = pipes[e] - 1;
        to[e] = pipes[e ^ 1] - 1;
        next[e] = head[u];
        head[u] = e;
    }
    int stuck = 0;
    for (int start = 0; start < n; start++) {
        if (colour[start]) continue;
        colour[start] = 1;
        int top = 0, odd = 0;
        stack[top++] = start;
        long long same = 0, total = 0;
        while (top > 0) {
            int u = stack[--top];
            same += colour[u] * (b[u] - a[u]);
            total += b[u] - a[u];
            for (int e = head[u]; e >= 0; e = next[e]) {
                int v = to[e];
                if (colour[v] == 0) {
                    colour[v] = -colour[u];
                    stack[top++] = v;
                } else if (colour[v] == colour[u]) {
                    odd = 1;
                }
            }
        }
        if (odd ? total % 2 != 0 : same != 0) stuck++;
    }
    free(head);
    free(next);
    free(to);
    free(colour);
    free(stack);
    return stuck;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    long long* a = (long long*)malloc(n * sizeof(long long));
    long long* b = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    for (int i = 0; i < n; i++) scanf("%lld", &b[i]);
    int* pipes = (int*)malloc((2 * m + 1) * sizeof(int));
    for (int i = 0; i < 2 * m; i++) scanf("%d", &pipes[i]);
    printf("%d\n", stuck_groups(n, a, b, m, pipes));
    free(a);
    free(b);
    free(pipes);
    return 0;
}
