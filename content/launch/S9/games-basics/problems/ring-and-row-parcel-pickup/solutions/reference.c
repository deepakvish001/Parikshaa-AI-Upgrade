#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* shape is "row" or "ring". Returns "First" or "Second". */
const char* pick_winner(long long n, long long k, const char* shape) {
    int first;
    if (k == 1) first = n % 2 == 1;
    else if (strcmp(shape, "row") == 0) first = 1;
    else first = n <= k;
    return first ? "First" : "Second";
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long n, k;
        char shape[8];
        if (scanf("%lld %lld %7s", &n, &k, shape) != 3) return 0;
        puts(pick_winner(n, k, shape));
    }
    return 0;
}
