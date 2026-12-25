#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int bit_length(int x) {
    int len = 0;
    while (x) {
        len++;
        x >>= 1;
    }
    return len;
}

/* Returns the number of pairs whose XOR is larger than both tags. */
long long count_pairs(int n, const int* a) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
