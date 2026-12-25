#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int* register_of_badges;
static int register_size;
static int asked = 0;

static int below(long long value) {
    int lo = 0, hi = register_size;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (register_of_badges[mid] < value) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}

int ask(int lo, int hi) {
    if (++asked > 30) {
        printf("Too many questions\n");
        exit(0);
    }
    return below((long long)hi + 1) - below(lo);
}

static int by_value(const void* a, const void* b) {
    int x = *(const int*)a, y = *(const int*)b;
    return (x > y) - (x < y);
}

/* Returns the badge number of the ambulance called k-th. */
int find_badge(int n, int y, int k) {
    int low = 0;
    for (int bit = 29; bit >= 0; bit--) {
        int first = y >> bit & 1;
        int start = low + (first << bit);
        int count = ask(start, start + ((1 << bit) - 1));
        if (k <= count) {
            low = start;
        } else {
            k -= count;
            low += (1 - first) << bit;
        }
    }
    return low;
}

int main(void) {
    int n, y, k;
    if (scanf("%d %d %d", &n, &y, &k) != 3) return 0;
    register_size = n;
    register_of_badges = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &register_of_badges[i]);
    qsort(register_of_badges, n, sizeof(int), by_value);
    printf("%d\n", find_badge(n, y, k));
    free(register_of_badges);
    return 0;
}
