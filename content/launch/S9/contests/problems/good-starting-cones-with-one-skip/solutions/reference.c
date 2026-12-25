#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int good_starts(int n, const int* a) {
    long long* total = (long long*)calloc(2 * n + 1, sizeof(long long));
    for (int i = 0; i < 2 * n; i++) total[i + 1] = total[i] + a[i % n];
    int* low = (int*)malloc((2 * n + 1) * sizeof(int));
    int* stack = (int*)malloc((2 * n + 1) * sizeof(int));
    int* window = (int*)malloc((2 * n + 1) * sizeof(int));
    int size = 0, head = 0, tail = 0, good = 0;
    low[2 * n] = 2147483647;
    stack[size++] = 2 * n;
    for (int s = 2 * n - 1; s >= 0; s--) {
        int smallest = a[s % n];
        while (size > 0 && total[stack[size - 1]] >= total[s]) {
            int other = low[stack[--size]];
            if (other < smallest) smallest = other;
        }
        low[s] = smallest;
        int fail = size == 0 ? 2 * n + 1 : stack[size - 1];
        stack[size++] = s;
        while (tail > head && total[window[tail - 1]] >= total[s + 1]) tail--;
        window[tail++] = s + 1;
        if (s < n) {
            while (window[head] > s + n) head++;
            long long lowest = total[window[head]] - total[s];
            if (fail > s + n || lowest >= smallest) good++;
        }
    }
    free(total);
    free(low);
    free(stack);
    free(window);
    return good;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++)
        if (scanf("%d", &a[i]) != 1) return 0;
    printf("%d\n", good_starts(n, a));
    free(a);
    return 0;
}
