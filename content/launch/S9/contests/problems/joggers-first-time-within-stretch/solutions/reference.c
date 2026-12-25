#include <stdio.h>
#include <stdlib.h>
#include <string.h>

double gather_time(int n, double L, const double* pos, const double* speed) {
    double t = 0;
    while (1) {
        double front = -1e18, back = 1e18, lead = 0, tail = 0;
        for (int i = 0; i < n; i++) {
            double x = pos[i] + speed[i] * t;
            if (x > front) { front = x; lead = speed[i]; }
            if (x < back) { back = x; tail = speed[i]; }
        }
        double width = front - back;
        if (width <= L + 1e-6) return t;
        double slope = lead - tail;
        if (slope >= 0) return -1.0;
        t += (width - L) / -slope;
    }
}

int main(void) {
    int n;
    double L;
    if (scanf("%d %lf", &n, &L) != 2) return 0;
    double* pos = (double*)malloc(n * sizeof(double));
    double* speed = (double*)malloc(n * sizeof(double));
    for (int i = 0; i < n; i++) scanf("%lf %lf", &pos[i], &speed[i]);
    double t = gather_time(n, L, pos, speed);
    if (t < 0) printf("-1\n");
    else printf("%.9f\n", t);
    free(pos);
    free(speed);
    return 0;
}
