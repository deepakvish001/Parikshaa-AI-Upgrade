#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int common(int a, int b) {
    while (b) { int t = a % b; a = b; b = t; }
    return a;
}

static int by_value(const void* p, const void* q) {
    int a = *(const int*)p, b = *(const int*)q;
    return (a > b) - (a < b);
}

/* Return the largest G that fits at least n - 1 posts. May reorder a. */
int largest_gap(int n, int* a) {
    /* TODO: your code here */
    return 1;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
