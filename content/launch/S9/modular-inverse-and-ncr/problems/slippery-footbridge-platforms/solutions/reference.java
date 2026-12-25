import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

    static long inverseOf(long base) {
        long e = MOD - 2, out = 1;
        while (e > 0) {
            if ((e & 1) == 1) out = out * base % MOD;
            base = base * base % MOD;
            e >>= 1;
        }
        return out;
    }

    // Platform i is crossed with probability a[i]/b[i]. Return the expected minutes of each question, mod 1000000007.
    static long[] walkTimes(int n, int[] a, int[] b, int[] left, int[] right) {
        long[] total = new long[n + 1];
        long step = 0;
        for (int i = 0; i < n; i++) {
            step = (b[i] + (b[i] - a[i]) * step) % MOD * inverseOf(a[i]) % MOD;
            total[i + 1] = (total[i] + step) % MOD;  // viz: step
        }
        long[] answers = new long[left.length];
        for (int k = 0; k < left.length; k++) answers[k] = (total[right[k]] - total[left[k]] + MOD) % MOD;
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] a = new int[n], b = new int[n], left = new int[q], right = new int[q];
        for (int i = 0; i < n; i++) {
            a[i] = in.nextInt();
            b[i] = in.nextInt();
        }
        for (int k = 0; k < q; k++) {
            left[k] = in.nextInt();
            right[k] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (long v : walkTimes(n, a, b, left, right)) out.append(v).append('\n');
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
