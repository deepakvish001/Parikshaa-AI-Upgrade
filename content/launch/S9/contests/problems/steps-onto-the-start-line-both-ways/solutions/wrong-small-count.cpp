#include <bits/stdc++.h>
using namespace std;

static long long floorDiv(long long a, long long b) {
    return a / b - (a % b < 0 ? 1 : 0);
}

long long lineTouches(int n, int L, const vector<int>& moves) {
    long long at = 0;
    int beeps = 0;
    for (int move : moves) {
        long long to = at + move;
        if (move > 0) {
            beeps += floorDiv(to, L) - floorDiv(at, L);  // viz: ahead
        } else {
            beeps += floorDiv(at - 1, L) - floorDiv(to - 1, L);  // viz: back
        }
        at = to;
    }
    return beeps;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, L;
    cin >> n >> L;
    vector<int> moves(n);
    for (int& v : moves) cin >> v;
    cout << lineTouches(n, L, moves) << '\n';
    return 0;
}
