#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* a[i] is the weight at place i (0-based). Returns the number of different rows. */
long long count_rows(int n, const int* a) {
    int* head = (int*)malloc(n * sizeof(int));
    int* next_one = (int*)malloc(n * sizeof(int));
    int* st = (int*)malloc(n * sizeof(int));
    int* tree = (int*)calloc(n + 1, sizeof(int));
    int top = 0;
    for (int i = 0; i < n; i++) {
        head[i] = -1;
        while (top > 0 && a[st[top - 1]] > a[i]) {
            int gone = st[--top];
            next_one[gone] = head[i];
            head[i] = gone;
        }
        st[top++] = i;
    }
    top = 0;
    long long total = 1;
    for (int r = 0; r < n; r++) {
        for (int left = head[r]; left >= 0; left = next_one[left])
            for (int k = left + 1; k <= n; k += k & -k) tree[k]++;
        while (top > 0 && a[st[top - 1]] <= a[r]) top--;
        for (int k = top == 0 ? 0 : st[top - 1] + 1; k > 0; k -= k & -k) total += tree[k];
        st[top++] = r;
    }
    free(head);
    free(next_one);
    free(st);
    free(tree);
    return total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%lld\n", count_rows(n, a));
    free(a);
    return 0;
}
