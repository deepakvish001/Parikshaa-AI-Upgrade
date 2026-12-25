#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int asked = 0, N;
int* SENDER;

/* 1 if parcels i and j have the same sender, else 0. */
int ask(int i, int j) {
    if (++asked > 2 * (N - 1) || i == j || i < 1 || j < 1 || i > N || j > N) {
        printf("Too many questions\n");
        exit(0);
    }
    return SENDER[i] == SENDER[j];
}

/* Returns the smallest parcel of the sender with more than n / 2 parcels and writes its count; 0 and 0 if none. */
int big_sender(int n, int* parcels) {
    /* TODO: your code here */
    *parcels = 0;
    return 0;
}

int main(void) {
    if (scanf("%d", &N) != 1) return 0;
    SENDER = (int*)calloc(N + 1, sizeof(int));
    for (int i = 1; i <= N; i++) scanf("%d", &SENDER[i]);
    /* call big_sender(N, &parcels) and print */
    free(SENDER);
    return 0;
}
