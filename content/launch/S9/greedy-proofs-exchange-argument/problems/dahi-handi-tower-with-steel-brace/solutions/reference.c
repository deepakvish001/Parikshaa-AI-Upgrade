#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int w, s, v;
} Boy;

static int by_sum(const void* a, const void* b) {
    const Boy* x = a;
    const Boy* y = b;
    return (x->w + x->s) - (y->w + y->s);
}

long long best_cheer(int n, const int* w, const int* s, const int* v) {
    Boy* boys = malloc(n * sizeof(Boy));
    int most = 0, heaviest = 0;
    for (int i = 0; i < n; i++) {
        boys[i].w = w[i];
        boys[i].s = s[i];
        boys[i].v = v[i];
        if (s[i] > most) most = s[i];
        if (w[i] > heaviest) heaviest = w[i];
    }
    int top = most + heaviest;
    qsort(boys, n, sizeof(Boy), by_sum);
    const long long low = -1000000000000LL;
    long long* open = malloc((top + 1) * sizeof(long long));
    long long* braced = malloc((top + 1) * sizeof(long long));
    for (int x = 0; x <= top; x++) open[x] = braced[x] = low;
    open[0] = 0;
    for (int k = 0; k < n; k++) {
        Boy b = boys[k];
        int span = b.s < top - b.w ? b.s : top - b.w;
        /* weights go downwards so that the same boy is not used twice */
        for (int x = top; x >= 0; x--) {
            long long best = braced[x];
            if (open[x] + b.v > best) best = open[x] + b.v;
            int from = x - b.w;
            if (from >= 0 && from <= span) {
                if (braced[from] + b.v > best) best = braced[from] + b.v;
                if (open[from] + b.v > open[x]) open[x] = open[from] + b.v;
            }
            braced[x] = best;
        }
    }
    long long answer = 0;
    for (int x = 0; x <= top; x++)
        if (braced[x] > answer) answer = braced[x];
    free(boys);
    free(open);
    free(braced);
    return answer;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* w = malloc(n * sizeof(int));
    int* s = malloc(n * sizeof(int));
    int* v = malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d %d", &w[i], &s[i], &v[i]);
    printf("%lld\n", best_cheer(n, w, s, v));
    return 0;
}
