#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long d;
    int x;
} Item;

static Item heap[200000];
static int heap_size = 0;

static void heap_push(long long d, int x) {
    int i = heap_size++;
    while (i > 0 && heap[(i - 1) / 2].d > d) {
        heap[i] = heap[(i - 1) / 2];
        i = (i - 1) / 2;
    }
    heap[i].d = d;
    heap[i].x = x;
}

static Item heap_pop(void) {
    Item top = heap[0], last = heap[--heap_size];
    int i = 0;
    while (2 * i + 1 < heap_size) {
        int c = 2 * i + 1;
        if (c + 1 < heap_size && heap[c + 1].d < heap[c].d) c++;
        if (heap[c].d >= last.d) break;
        heap[i] = heap[c];
        i = c;
    }
    heap[i] = last;
    return top;
}
typedef struct {
    int w, y;
} Road;

static int by_length(const void* a, const void* b) {
    return ((const Road*)a)->w - ((const Road*)b)->w;
}

static const long long FAR_AWAY = 1000000000000000000LL;

static void search(int n, const int* first, const Road* list, int start, long long* dist) {
    for (int i = 0; i <= n; i++) dist[i] = FAR_AWAY;
    dist[start] = 0;
    heap_push(0, start);
    while (heap_size > 0) {
        Item top = heap_pop();
        if (top.d > dist[top.x]) continue;
        for (int f = first[top.x]; f < first[top.x + 1]; f++) {
            long long nd = top.d + list[f].w;
            if (nd < dist[list[f].y]) {
                dist[list[f].y] = nd;
                heap_push(nd, list[f].y);
            }
        }
    }
}
/* Road j is u[j], v[j], w[j]. Returns the smallest time from 1 to n, or -1. */
long long fastest_run(int n, int m, const int* u, const int* v, const int* w) {
    int* first = (int*)calloc(n + 2, sizeof(int));
    int* fill = (int*)calloc(n + 2, sizeof(int));
    Road* list = (Road*)malloc((2 * m + 1) * sizeof(Road));
    for (int j = 0; j < m; j++) {
        first[u[j] + 1]++;
        first[v[j] + 1]++;
    }
    for (int i = 1; i <= n + 1; i++) first[i] += first[i - 1];
    for (int i = 0; i <= n; i++) fill[i] = first[i];
    for (int j = 0; j < m; j++) {
        Road a = {w[j], v[j]}, b = {w[j], u[j]};
        list[fill[u[j]]++] = a;
        list[fill[v[j]]++] = b;
    }
    long long* head = (long long*)malloc((n + 1) * sizeof(long long));
    long long* tail = (long long*)malloc((n + 1) * sizeof(long long));
    search(n, first, list, 1, head);
    search(n, first, list, n, tail);
    long long best = head[n];
    for (int x = 1; x <= n; x++) {
        qsort(list + first[x], first[x + 1] - first[x], sizeof(Road), by_length);
        long long in_min = FAR_AWAY, out_min = FAR_AWAY;
        for (int f = first[x]; f < first[x + 1]; f++) {
            int y = list[f].y;
            if (head[y] < in_min) in_min = head[y];
            if (tail[y] < out_min) out_min = tail[y];
            long long a = in_min + tail[y], b = head[y] + out_min;
            long long total = list[f].w + (a < b ? a : b);
            if (total < best) best = total;
        }
    }
    free(first);
    free(fill);
    free(list);
    free(head);
    free(tail);
    return best < FAR_AWAY ? best : -1;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* u = (int*)malloc((m + 1) * sizeof(int));
    int* v = (int*)malloc((m + 1) * sizeof(int));
    int* w = (int*)malloc((m + 1) * sizeof(int));
    for (int j = 0; j < m; j++) scanf("%d %d %d", &u[j], &v[j], &w[j]);
    printf("%lld\n", fastest_run(n, m, u, v, w));
    return 0;
}
