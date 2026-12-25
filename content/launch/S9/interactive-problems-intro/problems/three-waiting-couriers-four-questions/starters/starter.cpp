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
    // TODO: your code here
    return {0, 0, 0};
}

int main() {
    cin >> N >> DOORS[0] >> DOORS[1] >> DOORS[2];
    // call findCouriers(N) and print
    return 0;
}
