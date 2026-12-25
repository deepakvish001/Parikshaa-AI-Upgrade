#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { int key, id; } Item;
static void push(Item* h, int* size, int key, int id) {
    int i = (*size)++;
    while (i > 0 && h[(i - 1) / 2].key > key) {
        h[i] = h[(i - 1) / 2];
        i = (i - 1) / 2;
    }
    h[i].key = key;
    h[i].id = id;
}
static Item pop(Item* h, int* size) {
    Item top = h[0], last = h[--(*size)];
    int i = 0;
    while (2 * i + 1 < *size) {
        int j = 2 * i + 1;
        if (j + 1 < *size && h[j + 1].key < h[j].key) j++;
        if (h[j].key >= last.key) break;
        h[i] = h[j];
        i = j;
    }
    h[i] = last;
    return top;
}
typedef struct { int s, e, c; } Booking;
static int by_s(const void* p, const void* q) {
    int a = ((const Booking*)p)->s, b = ((const Booking*)q)->s;
    return (a > b) - (a < b);
}
/* booking i holds a spot on [s[i], e[i]) (n bookings); c[i] = 1 cannot be refused */
int fewest_refused(int n, int k, const int* s, const int* e, const int* c) {
    Booking* b = (Booking*)malloc(n * sizeof(Booking));
    for (int i = 0; i < n; i++) b[i].s = s[i], b[i].e = e[i], b[i].c = c[i];
    qsort(b, n, sizeof(Booking), by_s);
    Item* ends = (Item*)malloc(n * sizeof(Item));
    Item* optional = (Item*)malloc(n * sizeof(Item));
    char* gone = (char*)calloc(n, 1);
    int size = 0, spare = 0, active = 0, refused = 0;
    for (int i = 0; i < n; i++) {
        while (size && ends[0].key <= b[i].s)
            if (!gone[pop(ends, &size).id]) active--;
        push(ends, &size, b[i].e, i);
        if (!b[i].c) push(optional, &spare, -b[i].e, i);
        active++;
        if (active > k) {
            if (!spare || -optional[0].key <= b[i].s) { refused = -1; break; }
            gone[pop(optional, &spare).id] = 1;
            active--, refused++;
        }
    }
    free(b); free(ends); free(optional); free(gone);
    return refused;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* s = (int*)malloc(n * sizeof(int));
    int* e = (int*)malloc(n * sizeof(int));
    int* c = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d %d", &s[i], &e[i], &c[i]);
    printf("%d\n", fewest_refused(n, k, s, e, c));
    free(s); free(e); free(c);
    return 0;
}
