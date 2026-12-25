#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int* spf;
static int* power;
static long long divisors = 1;

static void change(int x, int sign) {
    while (x > 1) {
        int p = spf[x] ? spf[x] : x, e = 0;
        while (x % p == 0) x /= p, e++;
        int old = power[p];
        divisors = divisors / (old + 1) * (old + sign * e + 1);
        power[p] = old + sign * e;
    }
}

/* Returns the number of stretches whose product has at least k divisors. */
long long count_grand(int n, long long k, const int* a) {
    int top = 0;
    for (int i = 0; i < n; i++) if (a[i] > top) top = a[i];
    spf = (int*)calloc(top + 1, sizeof(int));
    for (int p = 2; (long long)p * p <= top; p++) {
        if (spf[p]) continue;
        for (int m = p * p; m <= top; m += p) if (!spf[m]) spf[m] = p;
    }
    power = (int*)calloc(top + 1, sizeof(int));
    long long total = 0;
    int left = 0;
    for (int right = 0; right < n; right++) {
        change(a[right], 1);
        while (left <= right && divisors >= k) change(a[left++], -1);
        total += left;
    }
    free(spf);
    free(power);
    return total;
}

int main(void) {
    int n;
    long long k;
    if (scanf("%d %lld", &n, &k) != 2) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%lld\n", count_grand(n, k, a));
    free(a);
    return 0;
}
