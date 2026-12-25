#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* a, const void* b) {
    int x = *(const int*)a, y = *(const int*)b;
    return (x > y) - (x < y);
}
/* Patient i is awake from l[i] to r[i]; rounds are at x, x+P, ... Returns met and writes the count of x. */
int best_offset(int n, int P, const int* l, const int* r, int* count_x) {
    int* up = (int*)malloc(2 * n * sizeof(int));
    int* down = (int*)malloc(2 * n * sizeof(int));
    int size = 0, always = 0;
    for (int i = 0; i < n; i++) {
        if (r[i] - l[i] + 1 >= P) {
            always++;
            continue;
        }
        int a = l[i] % P, b = r[i] % P;
        if (a <= b) {
            up[size] = a;
            down[size++] = b + 1;
        } else {
            up[size] = 0;
            down[size++] = b + 1;
            up[size] = a;
            down[size++] = P;
        }
    }
    qsort(up, size, sizeof(int), by_value);
    qsort(down, size, sizeof(int), by_value);
    int best = -1, ways = 0;
    int cur = always, last = 0, i = 0, j = 0;
    while (i < size || j < size || last < P) {
        int at = P, change = 0;
        if (j < size && (i >= size || down[j] <= up[i])) {
            at = down[j++];
            change = -1;
        } else if (i < size) {
            at = up[i++];
            change = 1;
        }
        if (at > last) {
            if (cur > best) {
                best = cur;
                ways = at - last;
            } else if (cur == best) {
                ways += at - last;
            }
            last = at;
        }
        cur += change;
    }
    free(up);
    free(down);
    *count_x = ways;
    return best;
}

int main(void) {
    int n, P;
    if (scanf("%d %d", &n, &P) != 2) return 0;
    int* l = (int*)malloc(n * sizeof(int));
    int* r = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d", &l[i], &r[i]);
    int count_x;
    int met = best_offset(n, P, l, r, &count_x);
    printf("%d %d\n", met, count_x);
    return 0;
}
