import java.io.*;
import java.util.*;

public class Main {
    // Coach i covers [s + (i - 1) * (L + g), that + L]. Return {coach, distance}.
    static long[] nearestCoach(long n, long L, long g, long s, long x) {
        if (x <= s) return new long[] {1, s - x};
        long block = L + g;  // viz: size
        long full = (x - s) / block;  // viz: which
        if (full >= n - 1) return new long[] {n, Math.max(0, x - (s + (n - 1) * block + L))};
        long offset = (x - s) % block;  // viz: where
        if (offset <= L) return new long[] {full + 1, 0};
        long behind = offset - L;  // viz: behind
        long ahead = block - offset;  // viz: ahead
        if (behind <= ahead) return new long[] {full + 1, behind};
        return new long[] {full + 2, ahead};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long n = in.nextLong();
        long L = in.nextLong();
        long g = in.nextLong();
        long s = in.nextLong();
        long x = in.nextLong();
        long[] answer = nearestCoach(n, L, g, s, x);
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
