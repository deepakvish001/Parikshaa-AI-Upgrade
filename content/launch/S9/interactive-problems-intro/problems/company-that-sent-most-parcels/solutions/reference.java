import java.io.*;
import java.util.*;

public class Main {
    static int asked = 0, N;
    static int[] SENDER;

    // 1 if parcels i and j have the same sender, else 0.
    static int ask(int i, int j) {
        if (++asked > 2 * (N - 1) || i == j || i < 1 || j < 1 || i > N || j > N) {
            System.out.println("Too many questions");
            System.exit(0);
        }
        return SENDER[i] == SENDER[j] ? 1 : 0;
    }

    // Return {smallest parcel of the sender with more than n / 2 parcels, its count}, or {0, 0}.
    static int[] bigSender(int n) {
        int cand = 1, balance = 1;
        for (int i = 2; i <= n; i++) {
            if (balance == 0) {  // viz: vote
                cand = i;
                balance = 1;
            } else if (ask(cand, i) == 1) {
                balance++;
            } else {
                balance--;
            }
        }
        int total = 1, first = cand;
        for (int i = 1; i <= n; i++) {
            if (i != cand && ask(cand, i) == 1) {
                total++;
                first = Math.min(first, i);
            }
        }
        if (2 * total > n) return new int[] {first, total};
        return new int[] {0, 0};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        N = in.nextInt();
        SENDER = new int[N + 1];
        for (int i = 1; i <= N; i++) SENDER[i] = in.nextInt();
        int[] answer = bigSender(N);
        System.out.println(answer[0] + " " + answer[1]);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
