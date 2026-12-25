#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int hours, rate;
} Wagon;

static int by_ratio(const void* a, const void* b) {
    const Wagon* x = (const Wagon*)a;
    const Wagon* y = (const Wagon*)b;
    int left = x->hours * y->rate, right = y->hours * x->rate;
    return left < right ? -1 : left > right ? 1 : 0;
}
/* hours[i] to empty wagon i, rate[i] rupees per waiting hour. Return the least total. */
long long smallest_fine(int n, const int* hours, const int* rate) {
    Wagon* order = (Wagon*)malloc(n * sizeof(Wagon));
    long long later = 0, clock = 0, total = 0, saved = 0;
    for (int i = 0; i < n; i++) {
        order[i].hours = hours[i];
        order[i].rate = rate[i];
        later += rate[i];
    }
    qsort(order, n, sizeof(Wagon), by_ratio);
    for (int i = 0; i < n; i++) {
        clock += order[i].hours;
        later -= order[i].rate;
        total += clock * order[i].rate;
        long long gain = clock * order[i].rate + order[i].hours * later;
        if (gain > saved) saved = gain;
    }
    free(order);
    return total - saved;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* hours = (int*)malloc(n * sizeof(int));
    int* rate = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d", &hours[i], &rate[i]);
    printf("%lld\n", smallest_fine(n, hours, rate));
    free(hours);
    free(rate);
    return 0;
}
