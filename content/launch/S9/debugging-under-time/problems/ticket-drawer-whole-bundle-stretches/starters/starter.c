#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int compare_long(const void* a, const void* b) {
    long long x = *(const long long*)a, y = *(const long long*)b;
    return (x > y) - (x < y);
}

/* Count the stretches of length >= L whose sum is divisible by m. */
long long bundle_stretches(int n, int L, int m, const int* a) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
