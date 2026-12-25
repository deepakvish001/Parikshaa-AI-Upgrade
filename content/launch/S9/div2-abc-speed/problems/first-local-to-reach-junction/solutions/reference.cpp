#include <bits/stdc++.h>
using namespace std;

// trains[i] = {f, p, r} of service i + 1. Return {arrival minute, service number}.
pair<long long, int> firstArrival(long long t, const vector<array<long long, 3>>& trains) {
    long long best = LLONG_MAX;
    int number = 0;
    for (int i = 0; i < (int)trains.size(); i++) {
        auto [f, p, r] = trains[i];
        long long leave = f;
        if (t > f) leave = f + (t - f + p - 1) / p * p;
        long long arrive = leave + r;  // viz: train
        if (arrive < best) {
            best = arrive;
            number = i + 1;
        }
    }
    return {best, number};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m;
    long long t;
    cin >> m >> t;
    vector<array<long long, 3>> trains(m);
    for (auto& x : trains) cin >> x[0] >> x[1] >> x[2];
    auto [arrive, number] = firstArrival(t, trains);
    cout << arrive << ' ' << number << '\n';
    return 0;
}
