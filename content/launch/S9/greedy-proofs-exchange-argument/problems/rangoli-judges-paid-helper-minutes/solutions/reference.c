#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { int t, d, c, h; } Job;
static int by_d(const void* p, const void* q) {
    int a = ((const Job*)p)->d, b = ((const Job*)q)->d;
    return (a > b) - (a < b);
}
typedef struct { int price, left; } Offer;
static void sift(Offer* h, int size, Offer x) {
    int i = 0;
    while (2 * i + 1 < size) {
        int j = 2 * i + 1;
        if (j + 1 < size && h[j + 1].price < h[j].price) j++;
        if (h[j].price >= x.price) break;
        h[i] = h[j];
        i = j;
    }
    h[i] = x;
}
/* rangoli i: minutes t[i], judge at d[i], c[i] per bought minute, at most h[i]; n rangolis */
long long least_cost(int n, const int* t, const int* d, const int* c, const int* h) {
    Job* jobs = (Job*)malloc(n * sizeof(Job));
    for (int i = 0; i < n; i++) jobs[i].t = t[i], jobs[i].d = d[i], jobs[i].c = c[i], jobs[i].h = h[i];
    qsort(jobs, n, sizeof(Job), by_d);
    Offer* heap = (Offer*)malloc(n * sizeof(Offer));
    int size = 0;
    long long now = 0, cost = 0;
    for (int k = 0; k < n && cost >= 0; k++) {
        now += jobs[k].t;
        int i = size++;
        while (i > 0 && heap[(i - 1) / 2].price > jobs[k].c) {
            heap[i] = heap[(i - 1) / 2];
            i = (i - 1) / 2;
        }
        heap[i].price = jobs[k].c;
        heap[i].left = jobs[k].h;
        while (now > jobs[k].d) {
            if (!size) { cost = -1; break; }
            long long late = now - jobs[k].d;
            int cut = heap[0].left < late ? heap[0].left : (int)late;
            now -= cut;
            cost += (long long)cut * heap[0].price;
            heap[0].left -= cut;
            if (heap[0].left == 0) {
                Offer last = heap[--size];
                if (size) sift(heap, size, last);
            }
        }
    }
    free(jobs);
    free(heap);
    return cost;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* t = (int*)malloc(n * sizeof(int));
    int* d = (int*)malloc(n * sizeof(int));
    int* c = (int*)malloc(n * sizeof(int));
    int* h = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d %d %d", &t[i], &d[i], &c[i], &h[i]);
    printf("%lld\n", least_cost(n, t, d, c, h));
    free(t); free(d); free(c); free(h);
    return 0;
}
