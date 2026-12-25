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
        // TODO: your code here
        return new long[q];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        // read the input, solve, print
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
