#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* a[0..n-1] are the periods. Returns the chain number from 1 and writes T / T' into value. */
int drop_one(int n, const int* a, int* value) {
    int top = 1;
    for (int i = 0; i < n; i++) {
        if (a[i] > top) top = a[i];
    }
    int* spf = (int*)calloc(top + 1, sizeof(int));
    int* first = (int*)malloc((top + 1) * sizeof(int));
    int* second = (int*)malloc((top + 1) * sizeof(int));
    for (int i = 0; i <= top; i++) first[i] = second[i] = 1;
    for (int p = 2; p <= top; p++) {
        if (spf[p]) continue;
        for (int m = p; m <= top; m += p) {
            if (!spf[m]) spf[m] = p;
        }
    }
    for (int i = 0; i < n; i++) {
        int x = a[i];
        while (x > 1) {
            int p = spf[x], q = 1;
            while (x % p == 0) x /= p, q *= p;
            if (q >= first[p]) {
                second[p] = first[p];
                first[p] = q;
            } else if (q > second[p]) {
                second[p] = q;
            }
        }
    }
    int best = 0, pick = 0;
    for (int i = 0; i < n; i++) {
        int x = a[i], gain = 1;
        while (x > 1) {
            int p = spf[x], q = 1;
            while (x % p == 0) x /= p, q *= p;
            if (q == first[p]) gain *= q / second[p];
        }
        if (gain > best) {
            best = gain;
            pick = i + 1;
        }
    }
    free(spf);
    free(first);
    free(second);
    *value = best;
    return pick;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* a = (int*)calloc(n, sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    int value;
    int chain = drop_one(n, a, &value);
    printf("%d %d\n", chain, value);
    free(a);
    return 0;
}
