#include <bits/stdc++.h>
using namespace std;

static int common(int a, int b) {
    while (b) { int t = a % b; a = b; b = t; }
    return a;
}

// Return the largest G that fits at least n - 1 posts.
int largestGap(vector<int> a) {
    // TODO: your code here
    return 1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    // read the input, solve, print
    return 0;
}
