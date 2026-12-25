#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* ql[k], qr[k] are the 1-based ends of window k. Write q letters 'O' or 'E' into out and end it with 0. */
void last_token_parity(int n, const int* a, int q, const int* ql, const int* qr, char* out) {
    int* odd = (int*)calloc(n + 1, sizeof(int));
    for (int i = 0; i < n; i++) odd[i + 1] = (odd[i] + a[i]) % 2;
    for (int k = 0; k < q; k++) out[k] = odd[qr[k]] != odd[ql[k] - 1] ? 'O' : 'E';
    out[q] = 0;
    free(odd);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    int* ql = (int*)malloc(q * sizeof(int));
    int* qr = (int*)malloc(q * sizeof(int));
    for (int k = 0; k < q; k++) scanf("%d %d", &ql[k], &qr[k]);
    char* out = (char*)malloc(q + 1);
    last_token_parity(n, a, q, ql, qr, out);
    printf("%s\n", out);
    free(a);
    free(ql);
    free(qr);
    free(out);
    return 0;
}
