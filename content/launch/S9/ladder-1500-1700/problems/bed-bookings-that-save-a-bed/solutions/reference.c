#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* a, const void* b) {
    long long x = *(const long long*)a, y = *(const long long*)b;
    return (x > y) - (x < y);
}
/* Booking i runs from l[i] up to r[i]. Returns the beds and writes the helpful bookings. */
int saving_bookings(int n, const int* l, const int* r, int* helpful) {
    long long* events = (long long*)malloc(2 * n * sizeof(long long));
    for (int i = 0; i < n; i++) {
        events[2 * i] = 2LL * l[i] + 1;
        events[2 * i + 1] = 2LL * r[i];
    }
    qsort(events, 2 * n, sizeof(long long), by_value);
    int cur = 0, peak = 0, first = 0, last = 0;
    for (int i = 0; i < 2 * n; i++) {
        int time = (int)(events[i] / 2);
        int change = events[i] % 2 == 1 ? 1 : -1;
        cur += change;
        if (cur > peak) {
            peak = cur;
            first = time;
        } else if (change < 0 && cur == peak - 1) {
            last = time;
        }
    }
    *helpful = 0;
    for (int i = 0; i < n; i++)
        if (l[i] <= first && r[i] >= last) (*helpful)++;
    free(events);
    return peak;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* l = (int*)malloc(n * sizeof(int));
    int* r = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d", &l[i], &r[i]);
    int helpful;
    int beds = saving_bookings(n, l, r, &helpful);
    printf("%d %d\n", beds, helpful);
    return 0;
}
