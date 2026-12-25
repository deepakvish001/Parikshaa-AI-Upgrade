import java.io.*;
import java.util.*;

public class Main {
    // Return the number of stretches that can be made all zero.
    static long countStretches(int[] a) {
        long[] totals = new long[3];
        java.util.HashMap<String, Long> seen = new java.util.HashMap<>();
        seen.put("0,0", 1L);
        long answer = 0;
        for (int i = 0; i < a.length; i++) {
            totals[i % 3] += a[i];
            String key = (totals[0] - totals[1]) + "," + (totals[1] - totals[2]);
            answer += seen.getOrDefault(key, 0L);  // viz: coach
            seen.merge(key, 1L, Long::sum);
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(countStretches(a));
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
