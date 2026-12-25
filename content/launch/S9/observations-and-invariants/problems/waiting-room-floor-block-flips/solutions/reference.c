#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* change i turns over the tile (r[i], c[i]). Writes q letters 'Y' or 'N' into out and ends it with 0. */
void cleanable_after(int h, int w, int q, const int* r, const int* c, char* out) {
    char* row = (char*)calloc(h + 1, 1);
    char* col = (char*)calloc(w + 1, 1);
    int odd = 0;
    for (int i = 0; i < q; i++) {
        row[r[i]] ^= 1;
        odd += row[r[i]] ? 1 : -1;
        col[c[i]] ^= 1;
        odd += col[c[i]] ? 1 : -1;
        out[i] = odd == 0 ? 'Y' : 'N';
    }
    out[q] = 0;
    free(row);
    free(col);
}

int main(void) {
    int h, w, q;
    if (scanf("%d %d %d", &h, &w, &q) != 3) return 0;
    int* r = (int*)malloc(q * sizeof(int));
    int* c = (int*)malloc(q * sizeof(int));
    for (int i = 0; i < q; i++) scanf("%d %d", &r[i], &c[i]);
    char* out = (char*)malloc(q + 1);
    cleanable_after(h, w, q, r, c, out);
    puts(out);
    free(r);
    free(c);
    free(out);
    return 0;
}
