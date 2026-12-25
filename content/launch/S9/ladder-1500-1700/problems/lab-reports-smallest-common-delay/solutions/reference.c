#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long c, room;
} Cut;

static Cut heap[30005];
static int held;

static void add(Cut x) {
    int i = held++;
    while (i > 0 && heap[(i - 1) / 2].c > x.c) {
        heap[i] = heap[(i - 1) / 2];
        i = (i - 1) / 2;
    }
    heap[i] = x;
}

static void drop(void) {
    Cut x = heap[--held];
    int i = 0;
    while (2 * i + 1 < held) {
        int k = 2 * i + 1;
        if (k + 1 < held && heap[k + 1].c < heap[k].c) k++;
        if (heap[k].c >= x.c) break;
        heap[i] = heap[k];
        i = k;
    }
    heap[i] = x;
}

static int by_day(const void* a, const void* b) {
    long long p = *(const long long*)a, q = *(const long long*)b;
    return (p > q) - (p < q);
}

static int fits(int n, const long long* t, long long money, long long x) {
    long long time = 0, spent = 0;
    held = 0;
    for (int i = 0; i < n; i++, t += 4) {
        time += t[1];
        Cut now = {t[3], t[1] - t[2]};
        add(now);
        while (time > t[0] + x) {
            if (held == 0) return 0;
            long long cut = time - t[0] - x;
            if (heap[0].room < cut) cut = heap[0].room;
            time -= cut;
            spent += cut * heap[0].c;
            heap[0].room -= cut;
            if (heap[0].room == 0) drop();
        }
        if (spent > money) return 0;
    }
    return 1;
}

/* test i is tests[4*i .. 4*i+3] = d, p, q, c */
long long smallest_delay(int n, long long* tests, long long money) {
    qsort(tests, n, 4 * sizeof(long long), by_day);
    long long low = 0, high = 0;
    for (int i = 0; i < n; i++) high += tests[4 * i + 1];
    while (low < high) {
        long long mid = (low + high) / 2;
        if (fits(n, tests, money, mid)) high = mid;
        else low = mid + 1;
    }
    return low;
}

int main(void) {
    int n;
    long long money;
    if (scanf("%d %lld", &n, &money) != 2) return 0;
    long long* tests = (long long*)malloc(4 * n * sizeof(long long));
    for (int i = 0; i < 4 * n; i++) scanf("%lld", &tests[i]);
    printf("%lld\n", smallest_delay(n, tests, money));
    free(tests);
    return 0;
}
