import java.io.*;
import java.util.*;

public class Main {
    static long heard(long x, int j, long[] before, long[] len, long period) {
        long rest = x % period - before[j - 1];
        long part = Math.min(len[j - 1], Math.max(0L, rest));
        return x / period * len[j - 1] + part;
    }

    // ask[i] = {l, r, j}. Return the q answers in order.
    static long[] loopSeconds(int n, long[] len, int q, long[][] ask) {
        long[] before = new long[n + 1];
        for (int i = 0; i < n; i++) before[i + 1] = before[i] + len[i];
        long period = before[n];
        long[] answers = new long[q];
        for (int i = 0; i < q; i++) {
            int j = (int) ask[i][2];
            answers[i] = heard(ask[i][1], j, before, len, period) - heard(ask[i][0] - 1, j, before, len, period);  // viz: ask
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        long[] len = new long[n];
        for (int i = 0; i < n; i++) len[i] = in.nextLong();
        long[][] ask = new long[q][3];
        for (int i = 0; i < q; i++)
            for (int k = 0; k < 3; k++) ask[i][k] = in.nextLong();
        StringBuilder out = new StringBuilder();
        for (long x : loopSeconds(n, len, q, ask)) out.append(x).append('\n');
        System.out.print(out);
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
