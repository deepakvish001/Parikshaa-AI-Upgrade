#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the number of winning first moves. */
int count_winning_takes(int n, const long long* a) {
    long long* numbers = (long long*)malloc(n * sizeof(long long));
    long long total = 0;
    for (int i = 0; i < n; i++) {
        long long y = a[i] + 1;
        while (y % 2 == 0) y /= 2;
        numbers[i] = (y - 1) / 2;
        total ^= numbers[i];
    }
    int result = 0;
    if (total != 0)
        for (int i = 0; i < n; i++)
            result += 2 * (numbers[i] ^ total) + 1 <= a[i];
    free(numbers);
    return result;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long* a = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    printf("%d\n", count_winning_takes(n, a));
    return 0;
}
