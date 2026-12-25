#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long total_time(int n, int m, const int* shown) {
    long long total = 0;
    int before = 0;
    for (int i = 0; i < n; i++) {
        total += m + ((shown[i] - before - m) % 60 + 60) % 60;
        before = shown[i];
    }
    return total;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* shown = (int*)malloc(sizeof(int) * n);
    for (int i = 0; i < n; i++) scanf("%d", &shown[i]);
    printf("%lld\n", total_time(n, m, shown));
    free(shown);
    return 0;
}
