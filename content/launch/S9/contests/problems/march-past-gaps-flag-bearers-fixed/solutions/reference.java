import java.io.*;
import java.util.*;

public class Main {
    // Students are x[0..n-1] in line order; flag[i] is 1 for a flag bearer. Return 2*T, or -1.
    static long twiceShortestTime(int n, long d, long[] x, int[] flag) {
        long walker = -1000000000000000000L, fixed = -1000000000000000000L;
        long answer = 0;
        for (int i = 0; i < n; i++) {
            long b = x[i] - i * d;
            if (flag[i] == 1) {
                if (fixed > b) return -1;
                if (walker > b) answer = Math.max(answer, 2 * (walker - b));  // viz: bearer
                fixed = b;
            } else {
                if (walker > b) answer = Math.max(answer, walker - b);
                if (fixed > b) answer = Math.max(answer, 2 * (fixed - b));  // viz: walker
                walker = Math.max(walker, b);
            }
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long d = in.nextLong();
        long[] x = new long[n];
        for (int i = 0; i < n; i++) x[i] = in.nextLong();
        String s = in.next();
        int[] flag = new int[n];
        for (int i = 0; i < n; i++) flag[i] = s.charAt(i) - '0';
        System.out.println(twiceShortestTime(n, d, x, flag));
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
