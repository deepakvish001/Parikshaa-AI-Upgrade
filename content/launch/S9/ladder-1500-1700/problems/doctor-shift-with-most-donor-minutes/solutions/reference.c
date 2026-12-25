#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* a, const void* b) {
    long long x = *(const long long*)a, y = *(const long long*)b;
    return (x > y) - (x < y);
}
/* Donor i stays from l[i] to r[i]; the shift lasts T minutes. Returns the best total. */
long long best_shift(int n, long long T, const long long* l, const long long* r) {
    long long* up = (long long*)malloc(2 * n * sizeof(long long));
    long long* down = (long long*)malloc(2 * n * sizeof(long long));
    for (int i = 0; i < n; i++) {
        up[2 * i] = l[i] - T;
        up[2 * i + 1] = r[i];
        down[2 * i] = r[i] - T;
        down[2 * i + 1] = l[i];
    }
    qsort(up, 2 * n, sizeof(long long), by_value);
    qsort(down, 2 * n, sizeof(long long), by_value);
    long long value = 0, slope = 0, best = 0, last = up[0] < down[0] ? up[0] : down[0];
    int i = 0, j = 0;
    while (i < 2 * n || j < 2 * n) {
        int take_down = i == 2 * n || (j < 2 * n && down[j] <= up[i]);
        long long at = take_down ? down[j++] : up[i++];
        value += slope * (at - last);
        if (value > best) best = value;
        slope += take_down ? -1 : 1;
        last = at;
    }
    free(up);
    free(down);
    return best;
}

int main(void) {
    int n;
    long long T;
    if (scanf("%d %lld", &n, &T) != 2) return 0;
    long long* l = (long long*)malloc(n * sizeof(long long));
    long long* r = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld %lld", &l[i], &r[i]);
    printf("%lld\n", best_shift(n, T, l, r));
    return 0;
}
