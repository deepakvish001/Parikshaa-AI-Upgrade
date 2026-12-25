#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Cut t into at most k groups; a group costs its sum minus its largest value. */
long long busiest_counter(int n, int k, const long long* t) {
    long long sum = 0, biggest = 0;
    for (int i = 0; i < n; i++) {
        sum += t[i];
        if (t[i] > biggest) biggest = t[i];
    }
    long long low = 0, high = sum - biggest;
    while (low < high) {
        long long mid = (low + high) / 2;
        int groups = 1;
        long long total = 0, top = 0;
        for (int i = 0; i < n; i++) {
            total += t[i];
            if (t[i] > top) top = t[i];
            if (total - top > mid) {
                groups++;
                total = top = t[i];
            }
        }
        if (groups <= k)
            high = mid;
        else
            low = mid + 1;
    }
    return low;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    long long* t = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld", &t[i]);
    printf("%lld\n", busiest_counter(n, k, t));
    return 0;
}
