#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* trains[i] = {f, p, r} of service i + 1. Returns the arrival minute and writes the service number. */
long long first_arrival(long long t, int m, long long trains[][3], int* number) {
    long long best = -1;
    for (int i = 0; i < m; i++) {
        long long f = trains[i][0], p = trains[i][1], r = trains[i][2];
        long long leave = f;
        if (t > f) leave = f + (t - f + p - 1) / p * p;
        if (best < 0 || leave + r < best) {
            best = leave + r;
            *number = i + 1;
        }
    }
    return best;
}

int main(void) {
    int m, number;
    long long t;
    if (scanf("%d %lld", &m, &t) != 2) return 0;
    long long (*trains)[3] = malloc((size_t)m * sizeof *trains);
    for (int i = 0; i < m; i++) scanf("%lld %lld %lld", &trains[i][0], &trains[i][1], &trains[i][2]);
    long long arrive = first_arrival(t, m, trains, &number);
    printf("%lld %d\n", arrive, number);
    free(trains);
    return 0;
}
