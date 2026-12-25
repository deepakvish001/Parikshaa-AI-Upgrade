#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int group, key, id;
} Order;

static int by_rule(const void* x, const void* y) {
    const Order* a = x;
    const Order* b = y;
    if (a->group != b->group) return a->group - b->group;
    return (a->key > b->key) - (a->key < b->key);
}

/* Returns the minute and writes the number of the cancelled order. */
long long best_cancel(int n, const int* fry, const int* soak, int* which) {
    Order* order = malloc(n * sizeof(Order));
    long long rest = 0, fried = 0;
    for (int i = 0; i < n; i++) {
        order[i].group = fry[i] > soak[i];
        order[i].key = fry[i] <= soak[i] ? fry[i] : -soak[i];
        order[i].id = i;
        rest += soak[i];
    }
    qsort(order, n, sizeof(Order), by_rule);
    long long* value = malloc(n * sizeof(long long));
    long long* after = calloc(n + 1, sizeof(long long));
    for (int k = 0; k < n; k++) {
        int i = order[k].id;
        fried += fry[i];
        value[k] = fried + rest;
        rest -= soak[i];
    }
    for (int k = n - 1; k >= 0; k--) after[k] = after[k + 1] > value[k] ? after[k + 1] : value[k];
    long long before = 0, best = -1;
    for (int k = 0; k < n; k++) {
        int i = order[k].id;
        long long finish = 0;
        if (k > 0) finish = before - soak[i];
        if (k < n - 1 && after[k + 1] - fry[i] > finish) finish = after[k + 1] - fry[i];
        if (best < 0 || finish < best || (finish == best && i + 1 < *which)) {
            best = finish;
            *which = i + 1;
        }
        if (value[k] > before) before = value[k];
    }
    free(order);
    free(value);
    free(after);
    return best;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* fry = malloc(n * sizeof(int));
    int* soak = malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d", &fry[i], &soak[i]);
    int which;
    long long minute = best_cancel(n, fry, soak, &which);
    printf("%lld %d\n", minute, which);
    return 0;
}
