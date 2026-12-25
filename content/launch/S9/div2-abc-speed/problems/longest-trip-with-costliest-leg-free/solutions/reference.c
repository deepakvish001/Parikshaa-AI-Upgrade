#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* fare[i] is the fare of leg i. Return the longest number of legs she can ride. */
int longest_trip(int n, long long b, const int* fare) {
    int* big = (int*)malloc(n * sizeof(int));
    int head = 0, tail = 0, left = 0, best = 0;
    long long total = 0;
    for (int right = 0; right < n; right++) {
        total += fare[right];
        while (tail > head && fare[big[tail - 1]] <= fare[right]) tail--;
        big[tail++] = right;
        while (total - fare[big[head]] > b) {
            total -= fare[left];
            if (big[head] == left) head++;
            left++;
        }
        if (right - left + 1 > best) best = right - left + 1;
    }
    free(big);
    return best;
}

int main(void) {
    int n;
    long long b;
    if (scanf("%d %lld", &n, &b) != 2) return 0;
    int* fare = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &fare[i]);
    printf("%d\n", longest_trip(n, b, fare));
    free(fare);
    return 0;
}
