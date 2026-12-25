import java.io.*;
import java.util.*;

public class Main {
    // a: the starting codes. Return the codes after t seconds.
    static int[] afterSeconds(int n, long t, int[] a) {
        int size = 2 * n + 2;
        int[] ring = new int[size], after = new int[size];
        for (int i = 0; i < n; i++) ring[i + 1] = ring[size - 1 - i] = a[i];
        int jump = 1;
        while (t > 0) {
            if ((t & 1) != 0) {
                for (int i = 0; i < size; i++) after[i] = ring[(i - jump + size) % size] ^ ring[(i + jump) % size];
                int[] swap = ring;
                ring = after;
                after = swap;
            }
            t >>= 1; jump = jump * 2 % size;  // viz: bit
        }
        return Arrays.copyOfRange(ring, 1, n + 1);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long t = in.nextLong();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        StringBuilder sb = new StringBuilder();
        for (int x : afterSeconds(n, t, a)) sb.append(x).append(' ');
        System.out.println(sb.toString().trim());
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
