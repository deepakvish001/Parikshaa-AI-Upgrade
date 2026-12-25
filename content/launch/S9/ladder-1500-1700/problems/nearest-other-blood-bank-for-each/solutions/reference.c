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
/* Road j is u[j], v[j], w[j]; bank holds k crossings. Writes the k nearest-partner times into best. */
void nearest_partner(int n, int m, const int* u, const int* v, const int* w, int k, const int* bank, long long* best) {
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* next = (int*)malloc((2 * m + 1) * sizeof(int));
    int* to = (int*)malloc((2 * m + 1) * sizeof(int));
    int* len = (int*)malloc((2 * m + 1) * sizeof(int));
    long long* dist = (long long*)malloc((n + 1) * sizeof(long long));
    int* owner = (int*)malloc((n + 1) * sizeof(int));
    for (int i = 0; i <= n; i++) {
        head[i] = -1;
        owner[i] = -1;
        dist[i] = 1LL << 60;
    }
    int e = 0;
    for (int j = 0; j < m; j++) {
        to[e] = v[j];
        len[e] = w[j];
        next[e] = head[u[j]];
        head[u[j]] = e++;
        to[e] = u[j];
        len[e] = w[j];
        next[e] = head[v[j]];
        head[v[j]] = e++;
    }
    for (int i = 0; i < k; i++) {
        dist[bank[i]] = 0;
        owner[bank[i]] = i;
        heap_push(0, bank[i]);
        best[i] = -1;
    }
    while (heap_size > 0) {
        Item top = heap_pop();
        if (top.d > dist[top.x]) continue;
        for (int f = head[top.x]; f >= 0; f = next[f]) {
            long long nd = top.d + len[f];
            if (nd < dist[to[f]]) {
                dist[to[f]] = nd;
                owner[to[f]] = owner[top.x];
                heap_push(nd, to[f]);
            }
        }
    }
    for (int j = 0; j < m; j++) {
        int a = owner[u[j]], b = owner[v[j]];
        if (a != b) {
            long long total = dist[u[j]] + w[j] + dist[v[j]];
            if (best[a] < 0 || total < best[a]) best[a] = total;
            if (best[b] < 0 || total < best[b]) best[b] = total;
        }
    }
    free(head);
    free(next);
    free(to);
    free(len);
    free(dist);
    free(owner);
}

int main(void) {
    int n, m, k;
    if (scanf("%d %d %d", &n, &m, &k) != 3) return 0;
    int* u = (int*)malloc((m + 1) * sizeof(int));
    int* v = (int*)malloc((m + 1) * sizeof(int));
    int* w = (int*)malloc((m + 1) * sizeof(int));
    for (int j = 0; j < m; j++) scanf("%d %d %d", &u[j], &v[j], &w[j]);
    int* bank = (int*)malloc(k * sizeof(int));
    for (int i = 0; i < k; i++) scanf("%d", &bank[i]);
    long long* best = (long long*)malloc(k * sizeof(long long));
    nearest_partner(n, m, u, v, w, k, bank, best);
    for (int i = 0; i < k; i++) printf("%lld%c", best[i], i + 1 < k ? ' ' : '\n');
    return 0;
}
