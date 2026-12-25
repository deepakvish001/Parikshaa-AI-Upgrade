#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int byValue(const void* a, const void* b) {
    int p = *(const int*)a, q = *(const int*)b;
    return p < q ? -1 : p > q ? 1 : 0;
}
/* l[i], r[i] are the days of parcel i. Return the smallest total cost. */
long long cheapest_racks(int n, const int* l, const int* r, long long R, long long F) {
    int* starts = (int*)malloc(n * sizeof(int));
    int* ends = (int*)malloc(n * sizeof(int));
    int* freedOn = (int*)malloc(n * sizeof(int));
    int* counts = (int*)malloc(n * sizeof(int));
    long long total = 0;
    for (int i = 0; i < n; i++) {
        starts[i] = l[i];
        ends[i] = r[i];
        total += (r[i] - l[i]) * R;
    }
    qsort(starts, n, sizeof(int), byValue);
    qsort(ends, n, sizeof(int), byValue);
    int top = 0, a = 0, b = 0;
    while (b < n) {
        int day = a < n && starts[a] < ends[b] ? starts[a] : ends[b];
        int need = 0;
        while (a < n && starts[a] == day) { need++; a++; }
        while (b < n && ends[b] == day) { need--; b++; }
        if (need < 0) {
            freedOn[top] = day;
            counts[top++] = -need;
        }
        while (need > 0 && top > 0) {
            int take = need < counts[top - 1] ? need : counts[top - 1];
            long long idleRent = (day - freedOn[top - 1]) * R;
            total += take * (idleRent < F ? idleRent : F);
            need -= take;
            counts[top - 1] -= take;
            if (counts[top - 1] == 0) top--;
        }
        if (need > 0) total += need * F;
    }
    free(starts);
    free(ends);
    free(freedOn);
    free(counts);
    return total;
}

int main(void) {
    int n;
    long long R, F;
    if (scanf("%d %lld %lld", &n, &R, &F) != 3) return 0;
    int* l = (int*)malloc(n * sizeof(int));
    int* r = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d", &l[i], &r[i]);
    printf("%lld\n", cheapest_racks(n, l, r, R, F));
    free(l);
    free(r);
    return 0;
}
