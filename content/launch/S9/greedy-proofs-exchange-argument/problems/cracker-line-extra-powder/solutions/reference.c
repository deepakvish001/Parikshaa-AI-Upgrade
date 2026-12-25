#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { long long x, r; } Cracker;
static int by_x(const void* p, const void* q) {
    long long a = ((const Cracker*)p)->x, b = ((const Cracker*)q)->x;
    return (a > b) - (a < b);
}
static int down(const void* p, const void* q) {
    long long a = *(const long long*)p, b = *(const long long*)q;
    return (a < b) - (a > b);
}
/* cracker i is at x[i] with reach r[i], there are n of them. Return the smallest B. */
long long extra_powder(int n, int m, const int* x, const int* r) {
    Cracker* c = (Cracker*)malloc(n * sizeof(Cracker));
    long long* gaps = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) c[i].x = x[i], c[i].r = r[i];
    qsort(c, n, sizeof(Cracker), by_x);
    int size = 0;
    long long reach = c[0].x + c[0].r;
    for (int i = 1; i < n; i++) {
        if (c[i].x > reach) gaps[size++] = c[i].x - reach;
        if (c[i].x + c[i].r > reach) reach = c[i].x + c[i].r;
    }
    qsort(gaps, size, sizeof(long long), down);
    long long answer = size >= m ? gaps[m - 1] : 0;
    free(c);
    free(gaps);
    return answer;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* x = (int*)malloc(n * sizeof(int));
    int* r = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d", &x[i], &r[i]);
    printf("%lld\n", extra_powder(n, m, x, r));
    free(x);
    free(r);
    return 0;
}
