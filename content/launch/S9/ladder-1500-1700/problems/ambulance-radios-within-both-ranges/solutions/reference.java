import java.io.*;
import java.util.*;

public class Main {
    // Return the number of linked pairs.
    static long countLinks(int n, int[] c, int[] s) {
        long[] order = new long[n];
        for (int i = 0; i < n; i++) order[i] = ((long) s[i] << 20) | c[i];
        Arrays.sort(order);
        int[] below = new int[1 << 21];
        long total = 0;
        for (int i = n - 1; i >= 0; i--) {
            int code = (int) (order[i] & 1048575), limit = (int) (order[i] >> 20), node = 1;
            for (int bit = 19; bit >= 0; bit--) {
                int mine = code >> bit & 1;
                if ((limit >> bit & 1) == 1) {
                    total += below[2 * node + mine];
                    node = 2 * node + (mine ^ 1);
                } else {
                    node = 2 * node + mine;
                }
            }
            total += below[node];  // viz: count
            for (node = (1 << 20) | code; node > 0; node >>= 1) below[node]++;
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] c = new int[n];
        int[] s = new int[n];
        for (int i = 0; i < n; i++) c[i] = in.nextInt();
        for (int i = 0; i < n; i++) s[i] = in.nextInt();
        System.out.println(countLinks(n, c, s));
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
