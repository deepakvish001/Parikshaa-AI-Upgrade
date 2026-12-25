#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Students are x[0..n-1] in line order; flag[i] is 1 for a flag bearer. Return 2*T, or -1. */
long long twice_shortest_time(int n, long long d, const long long* x, const int* flag) {
    long long walker = -1000000000000000000LL, fixed = -1000000000000000000LL;
    long long answer = 0;
    for (int i = 0; i < n; i++) {
        long long b = x[i] - (long long)i * d;
        if (flag[i] == 1) {
            if (fixed > b) return -1;
            if (walker > b && 2 * (walker - b) > answer) answer = 2 * (walker - b);
            fixed = b;
        } else {
            if (walker > b && walker - b > answer) answer = walker - b;
            if (fixed > b && 2 * (fixed - b) > answer) answer = 2 * (fixed - b);
            if (b > walker) walker = b;
        }
    }
    return answer;
}

int main(void) {
    int n;
    long long d;
    if (scanf("%d %lld", &n, &d) != 2) return 0;
    long long* x = (long long*)malloc(n * sizeof(long long));
    int* flag = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%lld", &x[i]);
    char* s = (char*)malloc(n + 2);
    scanf("%s", s);
    for (int i = 0; i < n; i++) flag[i] = s[i] - '0';
    printf("%lld\n", twice_shortest_time(n, d, x, flag));
    free(x);
    free(flag);
    free(s);
    return 0;
}
