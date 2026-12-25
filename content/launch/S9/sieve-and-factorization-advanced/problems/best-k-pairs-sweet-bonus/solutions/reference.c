#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the sum of the k largest gcd(a[i], a[j]) over pairs i < j. */
long long top_sum(int n, long long k, const int* a) {
    int top = 0;
    for (int i = 0; i < n; i++) if (a[i] > top) top = a[i];
    int* freq = (int*)calloc(top + 1, sizeof(int));
    for (int i = 0; i < n; i++) freq[a[i]]++;
    long long* exact = (long long*)calloc(top + 1, sizeof(long long));
    long long total = 0;
    for (int d = top; d >= 1; d--) {
        long long c = 0;
        for (int m = d; m <= top; m += d) c += freq[m];
        long long pairs = c * (c - 1) / 2;
        for (int m = 2 * d; m <= top; m += d) pairs -= exact[m];
        exact[d] = pairs;
        long long take = k < pairs ? k : pairs;
        total += take * d;
        k -= take;
    }
    free(freq);
    free(exact);
    return total;
}

int main(void) {
    int n;
    long long k;
    if (scanf("%d %lld", &n, &k) != 2) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%lld\n", top_sum(n, k, a));
    free(a);
    return 0;
}
