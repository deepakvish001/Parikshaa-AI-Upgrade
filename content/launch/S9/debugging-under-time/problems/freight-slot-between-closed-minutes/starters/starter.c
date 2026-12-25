#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_start(const void* a, const void* b) {
    const int* x = (const int*)a;
    const int* y = (const int*)b;
    return (x[0] > y[0]) - (x[0] < y[0]);
}

/* blocks holds s0 e0 s1 e1 ... Returns the number of starts and writes the earliest (or -1). */
int freight_starts(int n, int t, int d, int* blocks, int* first) {
    /* TODO: your code here */
    *first = -1;
    return 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
