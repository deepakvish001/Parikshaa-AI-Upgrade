#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int mark;
    long long space;
} Pick;

static int by_pick(const void* a, const void* b) {
    const Pick *x = a, *y = b;
    if (x->mark != y->mark) return x->mark < y->mark ? -1 : 1;
    return (x->space > y->space) - (x->space < y->space);
}

static Pick* picks(const int* v, const int* g, int from, int to) {
    Pick* found = (Pick*)malloc(((size_t)1 << (to - from)) * sizeof(Pick));
    found[0].mark = 0;
    found[0].space = 0;
    for (int i = from, have = 1; i < to; i++, have *= 2)
        for (int j = 0; j < have; j++) {
            found[have + j].mark = found[j].mark ^ g[i];
            found[have + j].space = found[j].space + v[i];
        }
    return found;
}

/* how many picks come at or before (mark, space) */
static int upto(const Pick* list, int size, int mark, long long space) {
    int lo = 0, hi = size;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (list[mid].mark < mark || (list[mid].mark == mark && list[mid].space <= space)) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}

/* Returns the number of accepted picks. */
long long count_picks(int n, long long C, int T, const int* v, const int* g) {
    int half = n / 2, size = 1 << (n - half);
    Pick* right = picks(v, g, half, n);
    qsort(right, size, sizeof(Pick), by_pick);
    Pick* left = picks(v, g, 0, half);
    long long total = 0;
    for (int i = 0; i < (1 << half); i++) {
        int want = T ^ left[i].mark;
        int count = upto(right, size, want, C - left[i].space) - upto(right, size, want, -1);
        if (count > 0) total += count;
    }
    free(left);
    free(right);
    return total;
}

int main(void) {
    int n, T;
    long long C;
    if (scanf("%d %lld %d", &n, &C, &T) != 3) return 0;
    int v[40], g[40];
    for (int i = 0; i < n; i++) scanf("%d", &v[i]);
    for (int i = 0; i < n; i++) scanf("%d", &g[i]);
    printf("%lld\n", count_picks(n, C, T, v, g));
    return 0;
}
