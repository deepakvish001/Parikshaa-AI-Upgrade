#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long heap[100005];
static int heap_size = 0;

static void heap_push(long long key) {
    int at = heap_size++;
    while (at > 0 && heap[(at - 1) / 2] > key) {
        heap[at] = heap[(at - 1) / 2];
        at = (at - 1) / 2;
    }
    heap[at] = key;
}

static long long heap_pop(void) {
    long long top = heap[0], key = heap[--heap_size];
    int at = 0;
    while (2 * at + 1 < heap_size) {
        int child = 2 * at + 1;
        if (child + 1 < heap_size && heap[child + 1] < heap[child]) child++;
        if (heap[child] >= key) break;
        heap[at] = heap[child];
        at = child;
    }
    heap[at] = key;
    return top;
}
/* a[i] is the code of athlete i from the front. Write the codes of the smallest line into order. */
void smallest_order(int n, const int* a, int* order) {
    static int waiting[100005], head[100005], to[2000005], nxt[2000005];
    int last[20], links = 0, done = 0;
    for (int b = 0; b < 20; b++) last[b] = -1;
    for (int i = 0; i < n; i++) head[i] = -1;
    for (int i = 0; i < n; i++) {
        for (int bit = 0; bit < 20; bit++) {
            if (!(a[i] >> bit & 1)) continue;
            int j = last[bit];
            if (j >= 0) {
                to[links] = i;
                nxt[links] = head[j];
                head[j] = links++;
                waiting[i]++;
            }
            last[bit] = i;
        }
    }
    for (int i = 0; i < n; i++)
        if (waiting[i] == 0) heap_push((long long)a[i] * n + i);
    while (heap_size > 0) {
        int i = (int)(heap_pop() % n);
        order[done++] = a[i];
        for (int e = head[i]; e >= 0; e = nxt[e]) {
            int k = to[e];
            if (--waiting[k] == 0) heap_push((long long)a[k] * n + k);
        }
    }
}

int main(void) {
    static int a[100005], order[100005];
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    smallest_order(n, a, order);
    for (int i = 0; i < n; i++) printf("%d%c", order[i], i + 1 < n ? ' ' : '\n');
    return 0;
}
