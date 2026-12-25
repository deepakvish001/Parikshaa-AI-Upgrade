#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_loss(const void* x, const void* y) {
    long long p = ((const long long*)x)[0], q = ((const long long*)y)[0];
    return (p < q) - (p > q);
}

/* people[2*i] is b of volunteer i and people[2*i+1] is a. */
long long most_blood(int n, long long* people, int k) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
