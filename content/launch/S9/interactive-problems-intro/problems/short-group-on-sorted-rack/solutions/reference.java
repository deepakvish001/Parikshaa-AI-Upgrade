import java.io.*;
import java.util.*;

public class Main {
    static int asked = 0, N, K, J, S, LIMIT = 0;

    // The code of the carton in slot i (1 <= i <= N). Every call is counted.
    static int ask(int i) {
        if (++asked > LIMIT || i < 1 || i > N) {
            System.out.println("Too many questions");
            System.exit(0);
        }
        int t = i - 1, part = N % K, block;
        if (t < (long) J * K) block = t / K;
        else if (t < (long) J * K + part) block = J;
        else block = J + 1 + (t - J * K - part) / K;
        return 3 * block + 1 + (int) ((long) block * S % 3);
    }

    // Return {code, first slot} of the code with fewer than k cartons.
    static int[] shortRun(int n, int k) {
        int lo = 0, hi = (n + k - 1) / k - 1;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            int first = ask(mid * k + 1);  // viz: first
            int last = ask(mid * k + k);  // viz: last
            if (first != last) hi = mid;
            else lo = mid + 1;
        }
        return new int[] {ask(lo * k + 1), lo * k + 1};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        N = in.nextInt();
        K = in.nextInt();
        J = in.nextInt();
        S = in.nextInt();
        int groups = (N + K - 1) / K;
        while ((1L << LIMIT) < groups) LIMIT++;
        LIMIT = 2 * LIMIT + 1;
        int[] answer = shortRun(N, K);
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
