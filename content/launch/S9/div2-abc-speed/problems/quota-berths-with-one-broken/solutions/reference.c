#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Fill chosen (length k) and return 1, or return 0 when no set exists. */
int pick_berths(long long n, long long k, long long s, long long b, long long* chosen) {
    long long low = b - 1, high = n - b;
    long long first = k - low > 0 ? k - low : 0;
    long long last = k < high ? k : high;
    for (long long t = first; t <= last; t++) {
        long long a = k - t;
        long long least = a * (a + 1) / 2 + t * b + t * (t + 1) / 2;
        long long most = a * (b - 1) - a * (a - 1) / 2 + t * n - t * (t - 1) / 2;
        if (least <= s && s <= most) {
            long long extra = s - least;
            long long starts[2] = {b, 0}, sizes[2] = {t, a}, rooms[2] = {high - t, low - a};
            long long at = 0;
            for (int part = 0; part < 2; part++) {
                for (long long j = sizes[part]; j >= 1; j--) {
                    long long lift = extra < rooms[part] ? extra : rooms[part];
                    extra -= lift;
                    chosen[at++] = starts[part] + j + lift;
                }
            }
            return 1;
        }
    }
    return 0;
}

int main(void) {
    long long n, k, s, b;
    if (scanf("%lld %lld %lld %lld", &n, &k, &s, &b) != 4) return 0;
    long long* chosen = (long long*)malloc(k * sizeof(long long));
    if (pick_berths(n, k, s, b, chosen)) {
        for (long long i = 0; i < k; i++) printf("%lld ", chosen[i]);
        printf("\n");
    } else {
        printf("-1\n");
    }
    free(chosen);
    return 0;
}
