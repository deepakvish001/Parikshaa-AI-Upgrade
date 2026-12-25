#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the sum of v * v over all periods, modulo 1000000007. */
long long total_strain(int n, const int* f) {
    const long long mod = 1000000007;
    int* prefix = (int*)calloc(n + 1, sizeof(int));
    for (int i = 0; i < n; i++) prefix[i + 1] = prefix[i] ^ f[i];  // viz: add
    long long total = 0;
    for (int i = 0; i < 20; i++) {
        for (int j = 0; j < 20; j++) {
            long long seen[4] = {0};
            for (int t = 0; t <= n; t++) seen[(prefix[t] >> i & 1) * 2 + (prefix[t] >> j & 1)]++;
            long long pairs = i == j ? seen[0] * seen[3] : seen[0] * seen[3] + seen[1] * seen[2];
            total = (total + pairs % mod * ((1LL << (i + j)) % mod)) % mod;
        }
    }
    free(prefix);
    return total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* f = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &f[i]);
    printf("%lld\n", total_strain(n, f));
    free(f);
    return 0;
}
