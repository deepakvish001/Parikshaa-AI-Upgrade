#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Command i is type[i] k[i]. Return the number of good stretches. */
long long home_stretches(int n, int x, int q, const int* type, const int* k) {
    int* seen = (int*)calloc(2 * (size_t)n, sizeof(int));
    seen[0] = 1;
    int flip = 0;
    long long shift = 0, total = 0;
    for (int i = 0; i < q; i++) {
        if (type[i] == 1) {
            shift = (shift + k[i]) % n;
        } else {
            flip = 1 - flip;
            shift = (k[i] - shift + n) % n;
        }
        long long need = ((2LL * x - shift) % n + n) % n;
        total += seen[shift * 2 + flip];
        total += seen[need * 2 + 1 - flip];
        seen[shift * 2 + flip]++;
    }
    free(seen);
    return total;
}

int main(void) {
    int n, x, q;
    if (scanf("%d %d %d", &n, &x, &q) != 3) return 0;
    int* type = (int*)malloc(q * sizeof(int));
    int* k = (int*)malloc(q * sizeof(int));
    for (int i = 0; i < q; i++) scanf("%d %d", &type[i], &k[i]);
    printf("%lld\n", home_stretches(n, x, q, type, k));
    free(type);
    free(k);
    return 0;
}
