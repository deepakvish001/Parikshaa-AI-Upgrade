#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int group, a, b;
    long long key;
} House;

static int by_group_key(const void* x, const void* y) {
    const House* p = x;
    const House* q = y;
    if (p->group != q->group) return p->group - q->group;
    return (p->key > q->key) - (p->key < q->key);
}

long long smallest_float(int n, const int* a, const int* b) {
    House* order = malloc(n * sizeof(House));
    for (int i = 0; i < n; i++) {
        order[i].group = b[i] < 0;
        order[i].a = a[i];
        order[i].b = b[i];
        order[i].key = b[i] >= 0 ? a[i] : -((long long)a[i] + b[i]);
    }
    qsort(order, n, sizeof(House), by_group_key);
    long long change = 0, start = 0;
    for (int i = 0; i < n; i++) {
        if (order[i].a - change > start) start = order[i].a - change;
        change += order[i].b;
    }
    free(order);
    return start;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* a = malloc(n * sizeof(int));
    int* b = malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d", &a[i], &b[i]);
    printf("%lld\n", smallest_float(n, a, b));
    return 0;
}
