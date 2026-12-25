#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* parcels p[k] and q[k] clash. Returns the value and writes the number of sets. */
long long best_truck(int n, const int* v, int m, const int* p, const int* q, long long* sets) {
    long long bad[40] = {0};
    for (int k = 0; k < m; k++) {
        bad[p[k] - 1] |= 1LL << (q[k] - 1);
        bad[q[k] - 1] |= 1LL << (p[k] - 1);
    }
    int half = n / 2;
    int rest = n - half;
    long long* best = (long long*)calloc((size_t)1 << rest, sizeof(long long));
    long long* ways = (long long*)calloc((size_t)1 << rest, sizeof(long long));
    ways[0] = 1;
    for (int i = 0; i < rest; i++) {
        int clash = (int)(bad[half + i] >> half);
        for (int mask = 0; mask < (1 << i); mask++) {
            int keep = mask & ~clash;
            long long top = best[mask], number = ways[mask];
            long long take = best[keep] + v[half + i];
            if (take > top) {
                top = take;
                number = ways[keep];
            } else if (take == top) {
                number += ways[keep];
            }
            best[(1 << i) | mask] = top;
            ways[(1 << i) | mask] = number;
        }
    }
    long long answer = 0, count = 0;
    for (int used = 0; used < (1 << half); used++) {
        long long total = 0;
        int free_mask = (1 << rest) - 1;
        int clean = 1;
        for (int i = 0; i < half; i++) {
            if (!(used >> i & 1)) continue;
            if (bad[i] & used) {
                clean = 0;
                break;
            }
            total += v[i];
            free_mask &= ~(int)(bad[i] >> half);
        }
        if (!clean) continue;
        long long whole = total + best[free_mask];
        if (whole > answer) {
            answer = whole;
            count = ways[free_mask];
        } else if (whole == answer) {
            count += ways[free_mask];
        }
    }
    free(best);
    free(ways);
    *sets = count;
    return answer;
}

int main(void) {
    int n, m, v[40], p[640], q[640];
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &v[i]);
    for (int k = 0; k < m; k++) scanf("%d %d", &p[k], &q[k]);
    long long sets;
    long long value = best_truck(n, v, m, p, q, &sets);
    printf("%lld %lld\n", value, sets);
    return 0;
}
