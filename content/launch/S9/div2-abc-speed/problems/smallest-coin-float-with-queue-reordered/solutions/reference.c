#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int give, take;
} Person;

static int by_order(const void* a, const void* b) {
    const Person* x = (const Person*)a;
    const Person* y = (const Person*)b;
    int gx = x->take >= x->give, gy = y->take >= y->give;
    if (gx != gy) return gy - gx;
    if (gx) return x->give < y->give ? -1 : x->give > y->give ? 1 : 0;
    return x->take > y->take ? -1 : x->take < y->take ? 1 : 0;
}
/* give[i] coins leave the drawer, then take[i] come in. Return the smallest start. */
long long smallest_float(int n, const int* give, const int* take) {
    Person* line = (Person*)malloc(n * sizeof(Person));
    for (int i = 0; i < n; i++) {
        line[i].give = give[i];
        line[i].take = take[i];
    }
    qsort(line, n, sizeof(Person), by_order);
    long long balance = 0, start = 0;
    for (int i = 0; i < n; i++) {
        if (line[i].give - balance > start) start = line[i].give - balance;
        balance += line[i].take - line[i].give;
    }
    free(line);
    return start;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* give = (int*)malloc(n * sizeof(int));
    int* take = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d", &give[i], &take[i]);
    printf("%lld\n", smallest_float(n, give, take));
    free(give);
    free(take);
    return 0;
}
