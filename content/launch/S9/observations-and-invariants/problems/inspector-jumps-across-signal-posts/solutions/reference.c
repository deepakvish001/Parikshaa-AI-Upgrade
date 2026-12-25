#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Write q letters 'Y' or 'N' into out and end it with 0. */
void can_stop(int n, const long long* p, long long x, int q, const long long* targets, char* out) {
    long long g = 0;
    for (int i = 0; i < n; i++) {
        long long a = g, b = llabs(p[i] - p[0]);
        while (b) {
            long long r = a % b;
            a = b;
            b = r;
        }
        g = a;
    }
    g *= 2;
    long long other = 2 * p[0] - x;
    for (int k = 0; k < q; k++) {
        long long y = targets[k];
        int ok = g ? (y - x) % g == 0 || (y - other) % g == 0 : y == x || y == other;
        out[k] = ok ? 'Y' : 'N';
    }
    out[q] = 0;
}

int main(void) {
    int n, q;
    long long x;
    if (scanf("%d %d %lld", &n, &q, &x) != 3) return 0;
    long long* p = (long long*)malloc(n * sizeof(long long));
    long long* targets = (long long*)malloc(q * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld", &p[i]);
    for (int i = 0; i < q; i++) scanf("%lld", &targets[i]);
    char* out = (char*)malloc(q + 1);
    can_stop(n, p, x, q, targets, out);
    printf("%s\n", out);
    free(p);
    free(targets);
    free(out);
    return 0;
}
