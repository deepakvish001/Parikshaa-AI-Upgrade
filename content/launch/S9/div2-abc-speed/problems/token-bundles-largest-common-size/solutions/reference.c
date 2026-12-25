#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Return g and fill sizes (length k), or return -1 when no split exists. */
long long split_tokens(long long S, int k, long long M, long long* sizes) {
    long long best = 0;
    for (long long d = 1; d * d <= S; d++) {
        if (S % d != 0) continue;
        long long pair[2] = {d, S / d};
        for (int j = 0; j < 2; j++) {
            long long g = pair[j];
            if (g > best && k <= S / g && S / g <= k * (M / g)) best = g;
        }
    }
    if (best == 0) return -1;
    long long base = S / best / k, extra = S / best % k;
    for (int i = 0; i < k; i++) sizes[i] = (base + (i < extra ? 1 : 0)) * best;
    return best;
}

int main(void) {
    long long S, M;
    int k;
    if (scanf("%lld %d %lld", &S, &k, &M) != 3) return 0;
    long long* sizes = (long long*)malloc(k * sizeof(long long));
    long long g = split_tokens(S, k, M, sizes);
    printf("%lld\n", g);
    if (g != -1) {
        for (int i = 0; i < k; i++) printf("%lld ", sizes[i]);
        printf("\n");
    }
    free(sizes);
    return 0;
}
