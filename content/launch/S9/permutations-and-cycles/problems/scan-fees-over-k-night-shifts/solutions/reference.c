#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* p[i] and f[i] are given for i = 1..n. Write the total of shelf i into answer[i - 1]. */
void total_fees(int n, int k, const int* p, const int* f, long long* answer) {
    long long* pre = (long long*)calloc(2 * n + 1, sizeof(long long));
    char* done = (char*)calloc(n + 1, 1);
    int* ring = (int*)calloc(n, sizeof(int));
    for (int start = 1; start <= n; start++) {
        if (done[start]) continue;
        int size = 0;
        for (int at = start; !done[at]; at = p[at]) {
            done[at] = 1;
            ring[size++] = at;
        }
        for (int i = 0; i < 2 * size; i++) pre[i + 1] = pre[i] + f[ring[i % size]];
        long long rounds = k / size;
        int rest = k % size;
        for (int i = 0; i < size; i++) {
            answer[ring[i] - 1] = rounds * pre[size] + pre[i + 1 + rest] - pre[i + 1];
        }
    }
    free(pre);
    free(done);
    free(ring);
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* p = (int*)calloc(n + 1, sizeof(int));
    int* f = (int*)calloc(n + 1, sizeof(int));
    long long* answer = (long long*)calloc(n, sizeof(long long));
    for (int i = 1; i <= n; i++) scanf("%d", &p[i]);
    for (int i = 1; i <= n; i++) scanf("%d", &f[i]);
    total_fees(n, k, p, f, answer);
    for (int i = 0; i < n; i++) printf("%lld ", answer[i]);
    printf("\n");
    free(p);
    free(f);
    free(answer);
    return 0;
}
