#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long total_odd(int n, const int* g) {
    int size = 0;
    for (int i = 0; i < n; i++)
        if (g[i] + 1 > size) size = g[i] + 1;
    int* last = (int*)calloc(size, sizeof(int));
    int* is_odd = (int*)calloc(size, sizeof(int));
    long long* odd = (long long*)calloc(size, sizeof(long long));
    for (int i = 1; i <= n; i++) {
        int x = g[i - 1];
        if (is_odd[x]) odd[x] += i - last[x];
        is_odd[x] ^= 1;
        last[x] = i;
    }
    long long total = 0;
    for (int x = 1; x < size; x++) {
        if (is_odd[x]) odd[x] += n + 1 - last[x];
        total += odd[x] * (n + 1 - odd[x]);
    }
    free(last);
    free(is_odd);
    free(odd);
    return total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* g = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &g[i]);
    printf("%lld\n", total_odd(n, g));
    free(g);
    return 0;
}
