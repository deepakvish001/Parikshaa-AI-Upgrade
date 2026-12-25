#include <bits/stdc++.h>
using namespace std;

// hours[i] to empty wagon i, rate[i] rupees per waiting hour. Return the least total.
long long smallestFine(int n, const vector<int>& hours, const vector<int>& rate) {
    vector<int> order(n);
    iota(order.begin(), order.end(), 0);
    sort(order.begin(), order.end(), [&](int a, int b) { return hours[a] * rate[b] < hours[b] * rate[a]; });
    long long later = 0, clock = 0;
    int total = 0;
    long long saved = 0;
    for (int r : rate) later += r;
    for (int i : order) {
        clock += hours[i];
        later -= rate[i];
        total += clock * rate[i];  // viz: add
        saved = std::max(saved, clock * rate[i] + hours[i] * later);
    }
    return total - saved;
}

int main() {
    int n;
    cin >> n;
    vector<int> hours(n), rate(n);
    for (int i = 0; i < n; i++) cin >> hours[i] >> rate[i];
    cout << smallestFine(n, hours, rate) << "\n";
}
