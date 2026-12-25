#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long heard(long long x, int j, const long long* before, const long long* len, long long period) {
    long long rest = x % period - before[j - 1];
    if (rest < 0) rest = 0;
    if (rest > len[j - 1]) rest = len[j - 1];
    return x / period * len[j - 1] + rest;
}

/* ask holds l r j three at a time. Write the q answers into answers. */
void loop_seconds(int n, const long long* len, int q, const long long* ask, long long* answers) {
    /* TODO: your code here */
    for (int i = 0; i < q; i++) answers[i] = 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
