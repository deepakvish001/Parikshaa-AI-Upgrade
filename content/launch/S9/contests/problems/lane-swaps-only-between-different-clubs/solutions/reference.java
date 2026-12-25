import java.io.*;
import java.util.*;

public class Main {
    static int minSwaps(int n, int[] b, int[] c) {
        boolean[] done = new boolean[n];
        int[] closed = new int[n + 1];
        int cycles = 0, total = 0, most = 0, low = c[0], high = c[0];
        for (int start = 0; start < n; start++) {
            low = Math.min(low, c[start]);
            high = Math.max(high, c[start]);
            if (done[start]) continue;
            int size = 0;
            boolean oneClub = true;
            for (int lane = start; !done[lane]; lane = b[lane] - 1) {
                done[lane] = true;
                size++;
                if (c[lane] != c[start]) oneClub = false;
            }
            cycles++;
            if (size > 1 && oneClub) {
                total++;
                most = Math.max(most, ++closed[c[start]]);  // viz: cycle
            }
        }
        if (total == 0) return n - cycles;
        if (low == high) return -1;
        return n - cycles + 2 * Math.max(most, (total + 1) / 2);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] b = new int[n];
        int[] c = new int[n];
        for (int i = 0; i < n; i++) b[i] = in.nextInt();
        for (int i = 0; i < n; i++) c[i] = in.nextInt();
        System.out.println(minSwaps(n, b, c));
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
