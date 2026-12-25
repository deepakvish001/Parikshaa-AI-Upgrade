import java.io.*;
import java.util.*;

public class Main {
    // Parcels are loaded in order. glass.charAt(i) is '1' or '0'. Return the trolleys needed, or -1.
    static int trolleysNeeded(long W, int c, long[] weight, String glass) {
        int used = 0, items = 0;
        long load = 0;
        boolean closed = true;
        for (int i = 0; i < weight.length; i++) {
            long w = weight[i];
            if (w > W) return -1;
            if (closed || load + w > W || items == c) {
                used++;
                load = 0;
                items = 0;
            }
            load += w;  // viz: put
            items++;
            closed = glass.charAt(i) == '1';
        }
        return used;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long W = in.nextLong();
        int c = in.nextInt();
        long[] weight = new long[n];
        for (int i = 0; i < n; i++) weight[i] = in.nextLong();
        String glass = in.next();
        System.out.println(trolleysNeeded(W, c, weight, glass));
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
