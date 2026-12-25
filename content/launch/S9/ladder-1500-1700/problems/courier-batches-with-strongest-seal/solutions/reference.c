#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the largest AND of the k batch XORs. */
int best_seal(int n, int k, const int* a) {
    int* prefix = (int*)calloc(n + 1, sizeof(int));
    for (int i = 0; i < n; i++) prefix[i + 1] = prefix[i] ^ a[i];
    int best = 0;
    for (int bit = 29; bit >= 0; bit--) {
        int want = best | (1 << bit);
        if ((prefix[n] & want) != (k % 2 ? want : 0)) continue;
        int need = want, cuts = 0;
        for (int i = 1; i < n; i++)
            if (cuts < k - 1 && (prefix[i] & want) == need) {
                cuts++;
                need ^= want;
            }
        if (cuts == k - 1) best = want;
    }
    free(prefix);
    return best;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%d\n", best_seal(n, k, a));
    free(a);
    return 0;
}
