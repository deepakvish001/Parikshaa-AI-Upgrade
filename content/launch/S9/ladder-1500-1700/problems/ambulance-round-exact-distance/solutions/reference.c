#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Writes the order into order[] and returns its length, 0 if there is none. */
int plan_round(int n, long long d, int* order) {
    if (d < n - 1 || d > (long long)n * (n - 1) / 2) return 0;
    long long extra = d - (n - 1);
    int len = 0, low = 2, high = n, at_left = 1;
    order[len++] = 1;
    while (low <= high) {
        int size = high - low + 1;
        if (extra >= size - 1) {
            extra -= size - 1;
            if (at_left) order[len++] = high--;
            else order[len++] = low++;
            at_left = !at_left;
            continue;
        }
        int straight = size - (int)extra - 1;
        if (at_left) {
            for (int x = low; x < low + straight; x++) order[len++] = x;
            for (int x = high; x >= low + straight; x--) order[len++] = x;
        } else {
            for (int x = high; x > high - straight; x--) order[len++] = x;
            for (int x = low; x <= high - straight; x++) order[len++] = x;
        }
        break;
    }
    return len;
}

int main(void) {
    int n;
    long long d;
    if (scanf("%d %lld", &n, &d) != 2) return 0;
    int* order = (int*)malloc(n * sizeof(int));
    int len = plan_round(n, d, order);
    if (len == 0) printf("-1");
    for (int i = 0; i < len; i++) printf("%d ", order[i]);
    printf("\n");
    free(order);
    return 0;
}
