#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { int l, r; } Duty;
static int by_l(const void* p, const void* q) {
    int a = ((const Duty*)p)->l, b = ((const Duty*)q)->l;
    return (a > b) - (a < b);
}
static int by_r(const void* p, const void* q) {
    int a = ((const Duty*)p)->r, b = ((const Duty*)q)->r;
    return (a > b) - (a < b);
}
/* volunteer i is on duty on [l[i], r[i]] (n volunteers), both ends included */
int fewest_captains(int n, const int* l, const int* r) {
    Duty* a = (Duty*)malloc(n * sizeof(Duty));
    Duty* b = (Duty*)malloc(n * sizeof(Duty));
    for (int i = 0; i < n; i++) a[i].l = b[i].l = l[i], a[i].r = b[i].r = r[i];
    qsort(a, n, sizeof(Duty), by_l);
    qsort(b, n, sizeof(Duty), by_r);
    int at = 0, far = 0, reach = 0, captains = 0;
    for (int k = 0; k < n; k++) {
        if (b[k].l <= reach) continue;
        while (at < n && a[at].l <= b[k].r) {
            if (a[at].r > far) far = a[at].r;
            at++;
        }
        reach = far, captains++;
    }
    free(a);
    free(b);
    return captains;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* l = (int*)malloc(n * sizeof(int));
    int* r = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d", &l[i], &r[i]);
    printf("%d\n", fewest_captains(n, l, r));
    free(l);
    free(r);
    return 0;
}
