#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int asked = 0, N, P, A, B, S;
const int TOP = 2000000000;

/* The load of shelf i. At most 29 calls. */
int ask(int i) {
    if (++asked > 29 || i < 1 || i > N) {
        printf("Too many questions\n");
        exit(0);
    }
    if (i == P) return TOP;
    if (i < P) return TOP - A * (P - i) - (int)((long long)i * S % A);
    return TOP - B * (i - P) - (int)((long long)i * S % B);
}

static int read_at(int x, int n) {
    return x <= n ? ask(x) : -x;
}

/* Returns the heaviest shelf and writes its load. */
int heaviest_shelf(int n, int* load) {
    if (n == 1) {
        *load = ask(1);
        return 1;
    }
    int fib[50] = {0, 1};
    int k = 1;
    while (fib[k] < n + 1) {
        k++;
        fib[k] = fib[k - 1] + fib[k - 2];
    }
    int lo = 0;
    int x = fib[k - 2], y = fib[k - 1];
    int at_x = read_at(x, n), at_y = read_at(y, n);
    while (k > 4) {
        k--;
        if (at_x < at_y) {
            lo = x;
            x = y;
            at_x = at_y;
            y = lo + fib[k - 1];
            at_y = read_at(y, n);
        } else {
            y = x;
            at_y = at_x;
            x = lo + fib[k - 2];
            at_x = read_at(x, n);
        }
    }
    if (at_x > at_y) {
        *load = at_x;
        return x;
    }
    *load = at_y;
    return y;
}

int main(void) {
    if (scanf("%d %d %d %d %d", &N, &P, &A, &B, &S) != 5) return 0;
    int load;
    int shelf = heaviest_shelf(N, &load);
    printf("%d %d\n", shelf, load);
    return 0;
}
