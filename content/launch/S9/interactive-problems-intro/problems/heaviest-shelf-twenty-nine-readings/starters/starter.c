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


/* Returns the heaviest shelf and writes its load. */
int heaviest_shelf(int n, int* load) {
    /* TODO: your code here */
    *load = 0;
    return 0;
}

int main(void) {
    if (scanf("%d %d %d %d %d", &N, &P, &A, &B, &S) != 5) return 0;
    /* call heaviest_shelf(N, &load) and print */
    return 0;
}
