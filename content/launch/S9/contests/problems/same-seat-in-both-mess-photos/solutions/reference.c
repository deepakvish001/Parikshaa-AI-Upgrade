#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int same_seats(int r, int c) {
    int a = r - 1, b = c - 1;
    while (b) {
        int rest = a % b;
        a = b;
        b = rest;
    }
    if (r == 1 || c == 1) return r * c;
    return a + 1;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int r, c;
        if (scanf("%d %d", &r, &c) != 2) return 0;
        printf("%d\n", same_seats(r, c));
    }
    return 0;
}
