#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int hcf(int a, int b) {
    while (b != 0) {
        int t = a % b;
        a = b;
        b = t;
    }
    return a;
}
/* p[i] is given for i = 1..n. Write the answer for ks[j] into answer[j]. */
void swaps_needed(int n, const int* p, int q, const long long* ks, int* answer) {
    char* done = (char*)calloc(n + 1, 1);
    int* count_of = (int*)calloc(n + 1, sizeof(int));
    int* lengths = (int*)calloc(n, sizeof(int));
    for (int start = 1; start <= n; start++) {
        if (done[start]) continue;
        int length = 0;
        for (int at = start; !done[at]; at = p[at]) {
            done[at] = 1;
            length++;
        }
        count_of[length]++;
    }
    int m = 0;
    for (int x = 1; x <= n; x++)
        if (count_of[x]) lengths[m++] = x;
    for (int j = 0; j < q; j++) {
        int rings = 0;
        for (int i = 0; i < m; i++) rings += count_of[lengths[i]] * hcf(lengths[i], (int)(ks[j] % lengths[i]));
        answer[j] = n - rings;
    }
    free(done);
    free(count_of);
    free(lengths);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* p = (int*)calloc(n + 1, sizeof(int));
    long long* ks = (long long*)calloc(q, sizeof(long long));
    int* answer = (int*)calloc(q, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &p[i]);
    for (int j = 0; j < q; j++) scanf("%lld", &ks[j]);
    swaps_needed(n, p, q, ks, answer);
    for (int j = 0; j < q; j++) printf("%d ", answer[j]);
    printf("\n");
    free(p);
    free(ks);
    free(answer);
    return 0;
}
