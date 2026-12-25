#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int asked = 0, N, K;
int* WEIGHT;

/* The weight of box i. At most 2k - 1 calls. */
int ask(int i) {
    if (++asked > 2 * K - 1 || i < 1 || i > N) {
        printf("Too many questions\n");
        exit(0);
    }
    return WEIGHT[i];
}


/* Writes into taken the weights of the k lightest boxes in increasing order. */
void lightest_boxes(int n, int k, int* taken) {
    /* TODO: your code here */
}

int main(void) {
    if (scanf("%d %d", &N, &K) != 2) return 0;
    WEIGHT = (int*)calloc(N + 1, sizeof(int));
    for (int i = 1; i <= N; i++) scanf("%d", &WEIGHT[i]);
    /* call lightest_boxes(N, K, taken) and print */
    free(WEIGHT);
    return 0;
}
