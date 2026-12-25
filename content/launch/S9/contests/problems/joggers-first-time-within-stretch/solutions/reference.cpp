#include <bits/stdc++.h>
using namespace std;

double gatherTime(int n, double L, const vector<double>& pos, const vector<double>& speed) {
    double t = 0;
    while (true) {
        double front = -1e18, back = 1e18, lead = 0, tail = 0;
        for (int i = 0; i < n; i++) {
            double x = pos[i] + speed[i] * t;
            if (x > front) front = x, lead = speed[i];
            if (x < back) back = x, tail = speed[i];
        }
        double width = front - back;  // viz: look
        if (width <= L + 1e-6) return t;
        double slope = lead - tail;
        if (slope >= 0) return -1.0;
        t += (width - L) / -slope;  // viz: jump
    }
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    double L;
    cin >> n >> L;
    vector<double> pos(n), speed(n);
    for (int i = 0; i < n; i++) cin >> pos[i] >> speed[i];
    double t = gatherTime(n, L, pos, speed);
    if (t < 0) cout << -1 << '\n';
    else cout << fixed << setprecision(9) << t << '\n';
    return 0;
}
