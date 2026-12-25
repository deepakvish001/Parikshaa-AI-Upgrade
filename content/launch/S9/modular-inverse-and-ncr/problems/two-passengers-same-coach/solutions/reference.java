import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

    static long inverseOf(long base) {
        long e = MOD - 2, out = 1;
        base %= MOD;
        while (e > 0) {
            if ((e & 1) == 1) out = out * base % MOD;
            base = base * base % MOD;
            e >>= 1;
        }
        return out;
    }

    // left[k] and right[k] are the block of draw k (1-based). Return the list of answers.
    static long[] sameCoach(int n, int[] c, int[] left, int[] right) {
        long[] total = new long[n + 1];
        long[] square = new long[n + 1];
        for (int i = 0; i < n; i++) {
            total[i + 1] = total[i] + c[i];
            square[i + 1] = square[i] + (long) c[i] * c[i];
        }
        long[] answers = new long[left.length];
        for (int k = 0; k < left.length; k++) {
            long t = total[right[k]] - total[left[k] - 1];
            long s = square[right[k]] - square[left[k] - 1];
            answers[k] = t < 2 ? -1 : (s - t) % MOD * inverseOf(t * (t - 1)) % MOD;  // viz: draw
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] c = new int[n], left = new int[q], right = new int[q];
        for (int i = 0; i < n; i++) c[i] = in.nextInt();
        for (int k = 0; k < q; k++) {
            left[k] = in.nextInt();
            right[k] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (long x : sameCoach(n, c, left, right)) out.append(x).append('\n');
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
