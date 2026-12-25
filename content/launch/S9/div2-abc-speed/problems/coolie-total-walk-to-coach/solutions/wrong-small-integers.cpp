#include <bits/stdc++.h>
using namespace std;

// n bags, at most k in one trip, coach d metres away. Return the total metres.
long long walkedMetres(long long n, long long k, long long d) {
    long long trips = (n + k - 1) / k;  // viz: trips
    long long forward = (int)((unsigned)trips * (unsigned)d);
    long long back = (trips - 1) * d;  // viz: back
    return forward + back;  // viz: total
}

int main() {
    long long n, k, d;
    cin >> n >> k >> d;
    cout << walkedMetres(n, k, d) << '\n';
    return 0;
}
