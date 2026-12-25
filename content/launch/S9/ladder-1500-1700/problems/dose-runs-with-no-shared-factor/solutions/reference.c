#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long count_runs(int n, const int* a) {
    int limit = 2;
    for (int i = 0; i < n; i++)
        if (a[i] + 1 > limit) limit = a[i] + 1;
    int* spf = (int*)calloc(limit, sizeof(int));
    int* last = (int*)malloc(limit * sizeof(int));
    for (int p = 0; p < limit; p++) last[p] = -1;
    for (int p = 2; p < limit; p++)
        if (!spf[p])
            for (int m = p; m < limit; m += p)
                if (!spf[m]) spf[m] = p;
    int start = 0;
    long long total = 0;
    for (int i = 0; i < n; i++) {
        int x = a[i];
        while (x > 1) {
            int p = spf[x];
            while (x % p == 0) x /= p;
            if (last[p] >= start) start = last[p] + 1;
            last[p] = i;
        }
        total += i - start + 1;
    }
    free(spf);
    free(last);
    return total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%lld\n", count_runs(n, a));
    free(a);
    return 0;
}
