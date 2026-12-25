#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value_down(const void* x, const void* y) {
    const int* a = (const int*)x;
    const int* b = (const int*)y;
    return b[0] - a[0];
}
/* h is the plan in order, r the reaches. Write how many heights each athlete clears into answer. */
void heights_cleared(int n, const int* h, int q, const int* r, int* answer) {
    static int tall[100005][2], ask[100005][2];
    for (int i = 0; i < n; i++) {
        tall[i][0] = h[i];
        tall[i][1] = i;
    }
    for (int j = 0; j < q; j++) {
        ask[j][0] = r[j];
        ask[j][1] = j;
    }
    qsort(tall, n, sizeof(tall[0]), by_value_down);
    qsort(ask, q, sizeof(ask[0]), by_value_down);
    int none = n + 1;
    int a = none, b = none, c = none;
    int added = 0;
    for (int k = 0; k < q; k++) {
        int j = ask[k][1];
        while (added < n && tall[added][0] > r[j]) {
            int at = tall[added++][1] + 1;
            if (at < a) {
                c = b;
                b = a;
                a = at;
            } else if (at < b) {
                c = b;
                b = at;
            } else if (at < c) {
                c = at;
            }
        }
        answer[j] = c < none ? c - 3 : n - (a < none) - (b < none);
    }
}

int main(void) {
    static int h[100005], r[100005], answer[100005];
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &h[i]);
    for (int i = 0; i < q; i++) scanf("%d", &r[i]);
    heights_cleared(n, h, q, r, answer);
    for (int i = 0; i < q; i++) printf("%d%c", answer[i], i + 1 < q ? ' ' : '\n');
    return 0;
}
