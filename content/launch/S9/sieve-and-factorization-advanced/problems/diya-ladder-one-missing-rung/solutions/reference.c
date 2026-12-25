#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the largest number of diyas in a ladder. */
int longest_ladder(int n, const int* a) {
    int top = 0;
    for (int i = 0; i < n; i++) if (a[i] > top) top = a[i];
    int* spf = (int*)calloc(top + 1, sizeof(int));
    for (int p = 2; (long long)p * p <= top; p++) {
        if (spf[p]) continue;
        for (int m = p * p; m <= top; m += p) if (!spf[m]) spf[m] = p;
    }
    char* here = (char*)calloc(top + 1, 1);
    for (int i = 0; i < n; i++) here[a[i]] = 1;
    int* plain = (int*)calloc(top + 1, sizeof(int));
    int* skip = (int*)calloc(top + 1, sizeof(int));
    int best = 0;
    for (int x = 1; x <= top; x++) {
        if (!here[x]) continue;
        int primes[10], k = 0;
        for (int rest = x; rest > 1;) {
            int p = spf[rest] ? spf[rest] : rest;
            primes[k++] = p;
            while (rest % p == 0) rest /= p;
        }
        int one = 1, two = 1;
        for (int i = 0; i < k; i++) {
            int y = x / primes[i];
            if (plain[y] >= one) one = plain[y] + 1;
            if (skip[y] >= two) two = skip[y] + 1;
            for (int j = i; j < k; j++) {
                int q = primes[j];
                if (y % q == 0 && plain[y / q] >= two) two = plain[y / q] + 1;
            }
        }
        plain[x] = one;
        skip[x] = one > two ? one : two;
        if (skip[x] > best) best = skip[x];
    }
    free(spf);
    free(here);
    free(plain);
    free(skip);
    return best;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%d\n", longest_ladder(n, a));
    free(a);
    return 0;
}
