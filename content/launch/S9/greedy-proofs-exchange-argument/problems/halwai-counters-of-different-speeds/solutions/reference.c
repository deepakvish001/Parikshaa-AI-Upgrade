#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int ascending(const void* a, const void* b) {
    return *(const int*)a - *(const int*)b;
}

long long least_waiting(int m, const int* v, int n, int* t) {
    qsort(t, n, sizeof(int), ascending);
    int* speed = malloc(m * sizeof(int));
    long long* price = malloc(m * sizeof(long long));
    for (int i = 0; i < m; i++) speed[i] = v[i];
    qsort(speed, m, sizeof(int), ascending);
    for (int i = 0; i < m; i++) price[i] = speed[i];
    long long total = 0;
    for (int k = n - 1; k >= 0; k--) {
        total += price[0] * t[k];
        long long p = price[0] + speed[0];
        int s = speed[0], at = 0;
        while (2 * at + 1 < m) {
            int child = 2 * at + 1;
            if (child + 1 < m && price[child + 1] < price[child]) child++;
            if (price[child] >= p) break;
            price[at] = price[child];
            speed[at] = speed[child];
            at = child;
        }
        price[at] = p;
        speed[at] = s;
    }
    free(speed);
    free(price);
    return total;
}

int main(void) {
    int m, n;
    if (scanf("%d %d", &m, &n) != 2) return 0;
    int* v = malloc(m * sizeof(int));
    int* t = malloc(n * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d", &v[i]);
    for (int i = 0; i < n; i++) scanf("%d", &t[i]);
    printf("%lld\n", least_waiting(m, v, n, t));
    return 0;
}
