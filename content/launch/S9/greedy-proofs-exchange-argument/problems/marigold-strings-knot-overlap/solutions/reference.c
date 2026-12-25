#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { int l, r; } Piece;
static int by_l(const void* p, const void* q) {
    int a = ((const Piece*)p)->l, b = ((const Piece*)q)->l;
    return (a > b) - (a < b);
}
/* the frame is [0, L]; piece i covers [l[i], r[i]] (n pieces); a knot needs k shared length */
int fewest_pieces(int n, int L, int k, const int* l, const int* r) {
    Piece* p = (Piece*)malloc(n * sizeof(Piece));
    int size = n;
    for (int i = 0; i < n; i++) p[i].l = l[i], p[i].r = r[i];
    qsort(p, size, sizeof(Piece), by_l);
    int at = 0, best = 0, reach = 0, used = 0;
    while (reach < L) {
        int limit = used ? reach - k : 0;
        while (at < size && p[at].l <= limit) {
            if (p[at].r > best) best = p[at].r;
            at++;
        }
        if (best <= reach) { used = -1; break; }
        reach = best, used++;
    }
    free(p);
    return used;
}

int main(void) {
    int n, L, k;
    if (scanf("%d %d %d", &n, &L, &k) != 3) return 0;
    int* l = (int*)malloc(n * sizeof(int));
    int* r = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d", &l[i], &r[i]);
    printf("%d\n", fewest_pieces(n, L, k, l, r));
    free(l);
    free(r);
    return 0;
}
