import java.io.*;
import java.util.*;

public class Main {
    // seen[i] is the entry after scan i+1, or -1. Return the largest sum, or -1.
    static long totalStock(int n, int[] seen) {
        int[] top = new int[n + 1];
        for (int i = 1; i <= n; i++) {
            int ceiling = top[i - 1] + 1;
            if (seen[i - 1] != -1) ceiling = Math.min(ceiling, seen[i - 1]);
            top[i] = ceiling;  // viz: left
        }
        for (int i = n - 1; i > 0; i--) top[i] = Math.min(top[i], top[i + 1] + 1);  // viz: right
        long total = 0;
        for (int i = 1; i <= n; i++) {
            if (Math.abs(top[i] - top[i - 1]) != 1) return -1;
            if (seen[i - 1] != -1 && seen[i - 1] != top[i]) return -1;
            total += top[i];
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] seen = new int[n];
        for (int i = 0; i < n; i++) seen[i] = in.nextInt();
        System.out.println(totalStock(n, seen));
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
