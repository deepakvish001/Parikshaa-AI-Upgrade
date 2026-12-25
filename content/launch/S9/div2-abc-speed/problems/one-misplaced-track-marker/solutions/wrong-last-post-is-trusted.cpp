#include <bits/stdc++.h>
using namespace std;

static int common(int a, int b) {
    while (b) { int t = a % b; a = b; b = t; }
    return a;
}

// Return the largest G that fits at least n - 1 posts.
int largestGap(vector<int> a) {
    sort(a.begin(), a.end());
    int n = a.size();
    vector<int> left(n, 0), right(n, 0);
    for (int i = 1; i < n; i++) left[i] = common(left[i - 1], a[i] - a[i - 1]);
    for (int i = n - 2; i >= 0; i--) right[i] = common(right[i + 1], a[i + 1] - a[i]);
    int best = 0;
    for (int i = 0; i < n - 1; i++) {
        int g;
        if (i == 0) g = right[1];
        else if (i == n - 1) g = left[n - 2];
        else g = common(common(left[i - 1], right[i + 1]), a[i + 1] - a[i - 1]);
        best = std::max(best, g);  // viz: drop
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> x(n);
    for (auto& v : x) cin >> v;
    cout << largestGap(x) << '\n';
    return 0;
}
