#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long walk(long long s, long long left, long long right) {
    long long a = llabs(s - left), b = llabs(s - right);
    return right - left + (a < b ? a : b);
}

/* Returns the fewest minutes to check all passengers except at most one. */
long long fastest_check(long long s, int m, const long long* coach) {
    if (m == 1) return 0;
    long long low1 = 4000000000LL, low2 = 4000000000LL, high1 = 0, high2 = 0;
    for (int i = 0; i < m; i++) {
        long long x = coach[i];
        if (x < low1) {
            low2 = low1;
            low1 = x;
        } else if (x < low2) {
            low2 = x;
        }
        if (x > high1) {
            high2 = high1;
            high1 = x;
        } else if (x > high2) {
            high2 = x;
        }
    }
    long long a = walk(s, low2, high1), b = walk(s, low1, high2);
    return a < b ? a : b;
}

int main(void) {
    int m;
    long long s;
    if (scanf("%d %lld", &m, &s) != 2) return 0;
    long long* coach = (long long*)malloc((size_t)m * sizeof(long long));
    for (int i = 0; i < m; i++) scanf("%lld", &coach[i]);
    printf("%lld\n", fastest_check(s, m, coach));
    free(coach);
    return 0;
}
