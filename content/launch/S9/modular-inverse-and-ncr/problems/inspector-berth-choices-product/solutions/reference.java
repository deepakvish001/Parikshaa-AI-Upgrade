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

    // coach[k] (1-based) gets value[k] free berths. Return the list of answers.
    static long[] planCounts(int n, int[] a, int[] coach, int[] value) {
        long product = 1;
        int zeros = 0;
        for (int x : a) {
            if (x == 0) zeros++;
            else product = product * x % MOD;
        }
        long[] answers = new long[coach.length];
        for (int k = 0; k < coach.length; k++) {
            int i = coach[k] - 1, v = value[k], old = a[i];
            if (old == 0) zeros--;
            else product = product * inverseOf(old) % MOD;
            if (v == 0) zeros++;
            else product = product * v % MOD;
            a[i] = v;
            answers[k] = zeros > 0 ? 0 : product;  // viz: change
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] a = new int[n], coach = new int[q], value = new int[q];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        for (int k = 0; k < q; k++) {
            coach[k] = in.nextInt();
            value[k] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (long x : planCounts(n, a, coach, value)) out.append(x).append('\n');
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
