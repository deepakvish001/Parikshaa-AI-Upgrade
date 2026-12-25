#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Write the smallest order into out (length n). */
void leaving_order(int c, int n, const int* a, int* out) {
    int i = 0, seen = 0, size = 0, head = 0, tail = 0, done = 0;
    int* stack = (int*)malloc(n * sizeof(int));
    int* window = (int*)malloc(n * sizeof(int));
    while (done < n) {
        int end = i + c - size;
        if (end > n) end = n;
        while (seen < end) {
            while (tail > head && a[window[tail - 1]] > a[seen]) tail--;
            window[tail++] = seen++;
        }
        while (tail > head && window[head] < i) head++;
        if (size > 0 && (tail == head || stack[size - 1] < a[window[head]])) {
            out[done++] = stack[--size];
        } else {
            int j = window[head++];
            for (; i < j; i++) stack[size++] = a[i];
            out[done++] = a[j];
            i = j + 1;
        }
    }
    free(stack);
    free(window);
}

int main(void) {
    int n, c;
    if (scanf("%d %d", &n, &c) != 2) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    int* out = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    leaving_order(c, n, a, out);
    for (int i = 0; i < n; i++) printf("%d ", out[i]);
    printf("\n");
    free(a);
    free(out);
    return 0;
}
