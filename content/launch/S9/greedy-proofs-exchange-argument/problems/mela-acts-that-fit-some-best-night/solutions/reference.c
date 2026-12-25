#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int s, e;
} Act;

static int by_end(const void* a, const void* b) {
    const Act* x = a;
    const Act* y = b;
    return (x->e > y->e) - (x->e < y->e);
}

static int by_late_start(const void* a, const void* b) {
    const Act* x = a;
    const Act* y = b;
    return (x->s < y->s) - (x->s > y->s);
}

static int up_to(const int* values, int size, int x) {
    int low = 0, high = size;
    while (low < high) {
        int mid = (low + high) / 2;
        if (values[mid] <= x) low = mid + 1;
        else high = mid;
    }
    return low;
}

/* Writes the three numbers into answer. */
void best_programmes(int n, const int* s, const int* e, int* answer) {
    Act* acts = malloc(n * sizeof(Act));
    for (int i = 0; i < n; i++) {
        acts[i].s = s[i];
        acts[i].e = e[i];
    }
    int* ends = malloc(n * sizeof(int));
    int* starts = malloc(n * sizeof(int));
    int size = 0, taken = 0, last = -1, first = 2000000000;
    qsort(acts, n, sizeof(Act), by_end);
    for (int i = 0; i < n; i++)
        if (acts[i].s >= last) {
            last = acts[i].e;
            ends[size++] = last;
        }
    qsort(acts, n, sizeof(Act), by_late_start);
    for (int i = 0; i < n; i++)
        if (acts[i].e <= first) {
            first = acts[i].s;
            starts[taken++] = -first;
        }
    int* holders = calloc(size + 1, sizeof(int));
    int some = 0, every = 0;
    for (int i = 0; i < n; i++) {
        int before = up_to(ends, size, s[i]);
        int after = up_to(starts, taken, -e[i]);
        if (before + 1 + after == size) {
            some++;
            holders[before + 1]++;
        }
    }
    for (int k = 0; k <= size; k++)
        if (holders[k] == 1) every++;
    answer[0] = size;
    answer[1] = some;
    answer[2] = every;
    free(acts);
    free(ends);
    free(starts);
    free(holders);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* s = malloc(n * sizeof(int));
    int* e = malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d", &s[i], &e[i]);
    int answer[3];
    best_programmes(n, s, e, answer);
    printf("%d %d %d\n", answer[0], answer[1], answer[2]);
    return 0;
}
