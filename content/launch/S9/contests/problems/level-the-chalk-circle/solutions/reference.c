#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long fewest_added(int n, const long long* a) {
    long long total = 0;
    for (int i = 0; i < n; i++) total += a[i];
    if (total % n) return n - total % n;
    long long goal = total / n, weighted = 0;
    for (int i = 1; i <= n; i++) weighted = (weighted + i * ((a[i - 1] - goal) % n)) % n;
    return weighted == 0 ? 0 : n;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long* a = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    printf("%lld\n", fewest_added(n, a));
    free(a);
    return 0;
}
