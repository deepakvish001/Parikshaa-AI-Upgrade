#include <bits/stdc++.h>
using namespace std;

int asked = 0, N, DOORS[3];

// Distance from door x to the closest courier. At most 4 calls.
int nearest(int x) {
    if (++asked > 4 || x < 1 || x > N) {  // viz: ask
        printf("Too many questions\n");
        exit(0);
    }
    return min({abs(x - DOORS[0]), abs(x - DOORS[1]), abs(x - DOORS[2])});
}

// Return the three doors in increasing order.
array<int, 3> findCouriers(int n) {
    int a = 1 + nearest(1);
    int c = n - nearest(n);
    int mid = a + (c - a) / 2;
    int d = nearest(mid);
    int b;
    if (d == 0) b = mid;
    else if (mid - d > a && (mid + d >= c || nearest(mid - d) == 0)) b = mid - d;
    else b = mid + d;
    return {a, b, c};
}

int main() {
    cin >> N >> DOORS[0] >> DOORS[1] >> DOORS[2];
    array<int, 3> r = findCouriers(N);
    cout << r[0] << ' ' << r[1] << ' ' << r[2] << '\n';
    return 0;
}
