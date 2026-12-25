#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static void link_to(int* near, int x, int y) {
    near[2 * x + (near[2 * x] ? 1 : 0)] = y;
}

/* at[i] is the track of wagon i + 1; cmds holds type a b. Writes the answers and returns how many. */
int run_yard(int n, int k, const int* at, int q, const int* cmds, int* answers) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
