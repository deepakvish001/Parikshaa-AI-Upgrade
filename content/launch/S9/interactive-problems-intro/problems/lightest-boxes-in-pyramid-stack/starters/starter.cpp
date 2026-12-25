#include <bits/stdc++.h>
using namespace std;

int asked = 0, N, K;
vector<int> WEIGHT;

// The weight of box i. At most 2k - 1 calls.
int ask(int i) {
    if (++asked > 2 * K - 1 || i < 1 || i > N) {
        printf("Too many questions\n");
        exit(0);
    }
    return WEIGHT[i];
}

// Return the weights of the k lightest boxes in increasing order.
vector<int> lightestBoxes(int n, int k) {
    // TODO: your code here
    return {};
}

int main() {
    scanf("%d %d", &N, &K);
    WEIGHT.assign(N + 1, 0);
    for (int i = 1; i <= N; i++) scanf("%d", &WEIGHT[i]);
    // call lightestBoxes(N, K) and print
    return 0;
}
