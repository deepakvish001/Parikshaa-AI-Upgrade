#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define TOP 100000
static int spf[TOP + 1];
static int first_at[TOP + 2];
static int next_at[TOP + 2];

static int terms(int value, int* d, int* w) {
    int size = 1;
    d[0] = 1;
    w[0] = 0;
    while (value > 1) {
        int p = spf[value] ? spf[value] : value;
        while (value % p == 0) value /= p;
        for (int i = 0; i < size; i++) {
            d[size + i] = d[i] * p;
            w[size + i] = w[i] + 1;
        }
        size *= 2;
    }
    return size;
}

static int below(const int* spots, int low, int high, int bound) {
    while (low < high) {
        int mid = (low + high) / 2;
        if (spots[mid] < bound) low = mid + 1;
        else high = mid;
    }
    return low;
}

/* Writes, for each visitor, the stalls in [l, r] sharing exactly one prime with x. */
void count_one(int n, const int* a, int q, const int* l, const int* r, const int* x, int* answers) {
    for (int p = 2; p * p <= TOP; p++) {
        if (spf[p]) continue;
        for (int m = p * p; m <= TOP; m += p) if (!spf[m]) spf[m] = p;
    }
    int d[64], w[64];
    for (int i = 0; i < n; i++) {
        int size = terms(a[i], d, w);
        for (int t = 1; t < size; t++) first_at[d[t] + 1]++;
    }
    for (int v = 1; v <= TOP + 1; v++) first_at[v] += first_at[v - 1];
    int* spots = (int*)malloc((first_at[TOP + 1] + 1) * sizeof(int));
    for (int v = 0; v <= TOP + 1; v++) next_at[v] = first_at[v];
    for (int i = 0; i < n; i++) {
        int size = terms(a[i], d, w);
        for (int t = 1; t < size; t++) spots[next_at[d[t]]++] = i + 1;
    }
    for (int k = 0; k < q; k++) {
        int size = terms(x[k], d, w);
        int total = 0;
        for (int t = 1; t < size; t++) {
            int from = first_at[d[t]], to = first_at[d[t] + 1];
            int inside = below(spots, from, to, r[k] + 1) - below(spots, from, to, l[k]);
            total += (w[t] % 2 ? w[t] : -w[t]) * inside;
        }
        answers[k] = total;
    }
    free(spots);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    int* l = (int*)malloc(q * sizeof(int));
    int* r = (int*)malloc(q * sizeof(int));
    int* x = (int*)malloc(q * sizeof(int));
    int* answers = (int*)malloc(q * sizeof(int));
    for (int i = 0; i < q; i++) scanf("%d %d %d", &l[i], &r[i], &x[i]);
    count_one(n, a, q, l, r, x, answers);
    for (int i = 0; i < q; i++) printf("%d\n", answers[i]);
    free(a);
    free(l);
    free(r);
    free(x);
    free(answers);
    return 0;
}
