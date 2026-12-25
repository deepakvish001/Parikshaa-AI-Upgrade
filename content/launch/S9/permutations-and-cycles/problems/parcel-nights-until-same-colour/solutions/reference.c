#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* p[i] and c[i] are given for i = 1..n. Write the answer of shelf i into answer[i - 1]. */
void return_times(int n, const int* p, const int* c, int* answer) {
    int* seen = (int*)calloc(n + 1, sizeof(int));
    int* ring = (int*)calloc(n, sizeof(int));
    char* done = (char*)calloc(n + 1, 1);
    for (int start = 1; start <= n; start++) {
        if (done[start]) continue;
        int size = 0;
        for (int at = start; !done[at]; at = p[at]) {
            done[at] = 1;
            ring[size++] = at;
        }
        for (int i = 2 * size - 1; i >= 0; i--) {
            int shelf = ring[i % size];
            if (i < size) answer[shelf - 1] = seen[c[shelf]] - i;
            seen[c[shelf]] = i;
        }
    }
    free(seen);
    free(ring);
    free(done);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* p = (int*)calloc(n + 1, sizeof(int));
    int* c = (int*)calloc(n + 1, sizeof(int));
    int* answer = (int*)calloc(n, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &p[i]);
    for (int i = 1; i <= n; i++) scanf("%d", &c[i]);
    return_times(n, p, c, answer);
    for (int i = 0; i < n; i++) printf("%d ", answer[i]);
    printf("\n");
    free(p);
    free(c);
    free(answer);
    return 0;
}
