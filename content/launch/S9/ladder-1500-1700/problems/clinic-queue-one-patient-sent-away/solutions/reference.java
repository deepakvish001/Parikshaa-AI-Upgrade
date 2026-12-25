import java.io.*;
import java.util.*;

public class Main {
    // Patient i arrives at a[i] and needs d[i] minutes. Return {minute, patient from 1}.
    static long[] earliestClose(int n, long[] a, long[] d) {
        long[] value = new long[n];
        long[] after = new long[n + 1];
        long rest = 0;
        for (int i = n - 1; i >= 0; i--) {
            rest += d[i];
            value[i] = a[i] + rest;
            after[i] = Math.max(after[i + 1], value[i]);
        }
        long best = Long.MAX_VALUE, before = -1000000000000000000L;
        int who = 0;
        for (int j = 0; j < n; j++) {
            long close = Math.max(before - d[j], after[j + 1]);  // viz: try
            if (close < best) {
                best = close;
                who = j + 1;
            }
            before = Math.max(before, value[j]);
        }
        return new long[] {best, who};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] a = new long[n];
        long[] d = new long[n];
        for (int i = 0; i < n; i++) {
            a[i] = in.nextLong();
            d[i] = in.nextLong();
        }
        long[] answer = earliestClose(n, a, d);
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
