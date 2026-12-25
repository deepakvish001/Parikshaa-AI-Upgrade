#include <stdio.h>
#include <stdlib.h>
#include <string.h>

struct Block {
    long long left, right, coolies, total, gap;
};

static int add_run(long long* out, int size, long long a, long long z) {
    if (size > 0 && out[size - 1] == a - 1) out[size - 1] = z;
    else {
        out[size++] = a;
        out[size++] = z;
    }
    return size;
}
/* Writes the runs l1, r1, l2, r2, ... into out (room for 4 * n values) and returns how many values were written. */
int settle_marks(int n, const int* x, const int* c, long long* out) {
    struct Block* stack = (struct Block*)malloc(n * sizeof(struct Block));
    int top = 0;
    for (int i = 0; i < n; i++) {
        struct Block b = {0, 0, c[i], (long long)c[i] * x[i], 0};
        while (1) {
            long long rest = b.total - b.coolies * (b.coolies - 1) / 2;
            b.left = rest / b.coolies;
            if (rest % b.coolies < 0) b.left--;
            b.gap = rest - b.left * b.coolies;
            b.right = b.left + b.coolies - 1 + (b.gap ? 1 : 0);
            if (top == 0 || stack[top - 1].right < b.left) break;
            top--;
            b.coolies += stack[top].coolies;
            b.total += stack[top].total;
        }
        stack[top++] = b;
    }
    int size = 0;
    for (int i = 0; i < top; i++) {
        struct Block b = stack[i];
        if (b.gap) {
            size = add_run(out, size, b.left, b.right - b.gap - 1);
            size = add_run(out, size, b.right - b.gap + 1, b.right);
        } else size = add_run(out, size, b.left, b.right);
    }
    free(stack);
    return size;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* x = (int*)malloc(n * sizeof(int));
    int* c = (int*)malloc(n * sizeof(int));
    long long* out = (long long*)malloc(4 * (size_t)n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%d %d", &x[i], &c[i]);
    int size = settle_marks(n, x, c, out);
    printf("%d\n", size / 2);
    for (int i = 0; i < size; i += 2) printf("%lld %lld\n", out[i], out[i + 1]);
    free(x);
    free(c);
    free(out);
    return 0;
}
