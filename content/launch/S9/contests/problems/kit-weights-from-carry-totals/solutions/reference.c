#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Fill a[0..n-1] with the weights and return 1, or return 0 if impossible. */
int kit_weights(int n, long long c, const long long* b, long long* a) {
    long long others = -(long long)n * c;
    for (int i = 0; i < n; i++) others += b[i];
    if (others % (n - 1) != 0) return 0;
    long long total = others / (n - 1);
    for (int i = 0; i < n; i++) {
        a[i] = total - (b[i] - c);
        if (a[i] < 1) return 0;
    }
    return 1;
}

int main(void) {
    int n;
    long long c;
    if (scanf("%d %lld", &n, &c) != 2) return 0;
    long long* b = (long long*)malloc(n * sizeof(long long));
    long long* a = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld", &b[i]);
    if (!kit_weights(n, c, b, a)) printf("-1");
    else for (int i = 0; i < n; i++) printf("%lld ", a[i]);
    printf("\n");
    free(a);
    free(b);
    return 0;
}
