#include <bits/stdc++.h>
using namespace std;

// fare[i] is the fare of leg i. Return the longest number of legs she can ride.
int longestTrip(int n, long long b, const vector<int>& fare) {
    deque<int> big;
    int left = 0, best = 0;
    long long total = 0;
    for (int right = 0; right < n; right++) {
        total += fare[right];
        while (!big.empty() && fare[big.back()] <= fare[right]) big.pop_back();
        big.push_back(right);
        while (total - fare[big.front()] > b) {
            total -= fare[left];  // viz: drop
            if (big.front() == left) big.pop_front();
            left++;
        }
        best = std::max(best, right - left + 1);  // viz: keep
    }
    return best;
}

int main() {
    int n;
    long long b;
    cin >> n >> b;
    vector<int> fare(n);
    for (int& x : fare) cin >> x;
    cout << longestTrip(n, b, fare) << "\n";
}
