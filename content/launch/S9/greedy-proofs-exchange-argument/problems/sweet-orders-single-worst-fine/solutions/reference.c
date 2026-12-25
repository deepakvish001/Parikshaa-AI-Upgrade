#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { long long limit; int t; } Job;
static int by_limit(const void* p, const void* q) {
    long long a = ((const Job*)p)->limit, b = ((const Job*)q)->limit;
    return (a > b) - (a < b);
}
/* order i: minutes t[i], promised minute d[i], fine per late minute w[i]; n orders */
long long smallest_worst_fine(int n, const int* t, const int* d, const int* w) {
    long long top = 0, sum = 0;
    for (int i = 0; i < n; i++) {
        if (w[i] > top) top = w[i];
        sum += t[i];
    }
    long long lo = 0, hi = top * sum;
    Job* jobs = (Job*)malloc(n * sizeof(Job));
    while (lo < hi) {
        long long mid = (lo + hi) / 2, now = 0;
        for (int i = 0; i < n; i++) jobs[i].limit = d[i] + mid / w[i], jobs[i].t = t[i];
        qsort(jobs, n, sizeof(Job), by_limit);
        int ok = 1;
        for (int i = 0; i < n && ok; i++) {
            now += jobs[i].t;
            ok = now <= jobs[i].limit;
        }
        if (ok) hi = mid;
        else lo = mid + 1;
    }
    free(jobs);
    return lo;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* t = (int*)malloc(n * sizeof(int));
    int* d = (int*)malloc(n * sizeof(int));
    int* w = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d %d", &t[i], &d[i], &w[i]);
    printf("%lld\n", smallest_worst_fine(n, t, d, w));
    free(t); free(d); free(w);
    return 0;
}
