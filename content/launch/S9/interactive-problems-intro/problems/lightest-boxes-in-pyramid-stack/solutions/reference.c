#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int asked = 0, N, K;
int* WEIGHT;

/* The weight of box i. At most 2k - 1 calls. */
int ask(int i) {
    if (++asked > 2 * K - 1 || i < 1 || i > N) {
        printf("Too many questions\n");
        exit(0);
    }
    return WEIGHT[i];
}

typedef struct {
    int weight;
    int box;
} Entry;

static void push_entry(Entry* heap, int* size, Entry e) {
    int at = (*size)++;
    while (at > 0 && heap[(at - 1) / 2].weight > e.weight) {
        heap[at] = heap[(at - 1) / 2];
        at = (at - 1) / 2;
    }
    heap[at] = e;
}

static Entry pop_entry(Entry* heap, int* size) {
    Entry top = heap[0], last = heap[--(*size)];
    int at = 0;
    while (2 * at + 1 < *size) {
        int child = 2 * at + 1;
        if (child + 1 < *size && heap[child + 1].weight < heap[child].weight) child++;
        if (heap[child].weight >= last.weight) break;
        heap[at] = heap[child];
        at = child;
    }
    heap[at] = last;
    return top;
}

/* Writes into taken the weights of the k lightest boxes in increasing order. */
void lightest_boxes(int n, int k, int* taken) {
    Entry* heap = (Entry*)malloc((2 * (size_t)k + 2) * sizeof(Entry));
    int size = 0, done = 0;
    push_entry(heap, &size, (Entry){ask(1), 1});
    while (done < k) {
        Entry top = pop_entry(heap, &size);
        taken[done++] = top.weight;
        if (done < k) {
            for (int child = 2 * top.box; child <= 2 * top.box + 1; child++) {
                if (child <= n) push_entry(heap, &size, (Entry){ask(child), child});
            }
        }
    }
    free(heap);
}

int main(void) {
    if (scanf("%d %d", &N, &K) != 2) return 0;
    WEIGHT = (int*)calloc(N + 1, sizeof(int));
    for (int i = 1; i <= N; i++) scanf("%d", &WEIGHT[i]);
    int* taken = (int*)calloc(K, sizeof(int));
    lightest_boxes(N, K, taken);
    for (int i = 0; i < K; i++) printf("%d ", taken[i]);
    printf("\n");
    free(taken);
    free(WEIGHT);
    return 0;
}
