#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long fewest_servings(int n, const long long* rotis) {
    long long s = 0, least = 0, total = 0, odd_pairs = 0, top = 0;
    for (int i = 0; i < n; i++)
        if (rotis[i] > top) top = rotis[i];
    for (int i = 1; i < n; i++) {
        s = rotis[i - 1] - s;
        total += s;
        if (i % 2 == 1) {
            odd_pairs++;
            if (s > least) least = s;
        } else if (s > 0) {
            return -1;
        }
    }
    long long last = rotis[n - 1] - s;
    long long level;
    if (n % 2 == 0) {
        if (last != 0) return -1;
        level = least > top ? least : top;
    } else {
        level = last;
        if (level < least || level < top) return -1;
    }
    return odd_pairs * level - total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long* rotis = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld", &rotis[i]);
    printf("%lld\n", fewest_servings(n, rotis));
    free(rotis);
    return 0;
}
