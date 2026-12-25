#include <bits/stdc++.h>
using namespace std;

int asked = 0, N;
vector<int> SENDER;

// 1 if parcels i and j have the same sender, else 0.
int ask(int i, int j) {
    if (++asked > 2 * (N - 1) || i == j || i < 1 || j < 1 || i > N || j > N) {
        printf("Too many questions\n");
        exit(0);
    }
    return SENDER[i] == SENDER[j];
}

// Return {smallest parcel of the sender with more than n / 2 parcels, its count}, or {0, 0}.
pair<int, int> bigSender(int n) {
    // TODO: your code here
    return {0, 0};
}

int main() {
    scanf("%d", &N);
    SENDER.assign(N + 1, 0);
    for (int i = 1; i <= N; i++) scanf("%d", &SENDER[i]);
    // call bigSender(N) and print
    return 0;
}
