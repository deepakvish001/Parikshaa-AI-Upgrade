import java.io.*;
import java.util.*;

public class Main {
    // Count pairs from different coaches whose berth numbers differ by exactly d.
    static long friendPairs(int n, int d, int[] coach, int[] berth) {
        HashMap<Long, Integer> everyone = new HashMap<>();
        HashMap<String, Integer> same = new HashMap<>();
        long total = 0;
        for (int i = 0; i < n; i++) {
            long v = berth[i];
            long[] wanted = d == 0 ? new long[] {v} : new long[] {v - d, v + d};
            for (long u : wanted) {
                total += everyone.getOrDefault(u, 0);  // viz: look
                total -= same.getOrDefault(coach[i] + " " + u, 0);
            }
            everyone.merge(v, 1, Integer::sum);
            same.merge(coach[i] + " " + v, 1, Integer::sum);
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), d = in.nextInt();
        int[] coach = new int[n];
        int[] berth = new int[n];
        for (int i = 0; i < n; i++) {
            coach[i] = in.nextInt();
            berth[i] = in.nextInt();
        }
        System.out.println(friendPairs(n, d, coach, berth));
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
