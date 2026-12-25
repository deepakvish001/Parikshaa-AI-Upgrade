import java.io.*;
import java.util.*;

public class Main {
    static long minSwitches(String facing, int k) {
        long best = -1;
        int n = facing.length();
        for (int first = 0; first < 2; first++) {
            int[] balance = new int[k];
            long total = 0;
            for (int i = 0; i < n; i++) {
                int have = facing.charAt(i) == 'R' ? 1 : 0;
                int want = (i + first) % 2;
                balance[i % k] += have - want;
                total += Math.abs(balance[i % k]);  // viz: walk
            }
            boolean fits = true;
            for (int b : balance) fits = fits && b == 0;
            if (fits && (best < 0 || total < best)) best = total;
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        String facing = in.next();
        System.out.println(minSwitches(facing, k));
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
