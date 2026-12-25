import java.io.*;
import java.util.*;

public class Main {
    // Booking i + 1 carries people[i] from from[i] to to[i]. Return its number, 0 or -1.
    static int bookingToCancel(int n, long c, int[] from, int[] to, int[] people) {
        int m = people.length;
        long[] change = new long[n + 1];
        for (int i = 0; i < m; i++) {
            change[from[i]] += people[i];
            change[to[i]] -= people[i];
        }
        long load = 0, excess = 0;
        int first = 0, last = 0;
        for (int leg = 1; leg < n; leg++) {
            load += change[leg];  // viz: leg
            if (load > c) {
                if (first == 0) first = leg;
                last = leg;
                excess = Math.max(excess, load - c);
            }
        }
        if (first == 0) return 0;
        int best = -1;
        for (int i = 0; i < m; i++) {
            if (from[i] <= first && to[i] > last && people[i] >= excess) {  // viz: try
                if (best == -1 || people[i] < people[best - 1]) best = i + 1;
            }
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        long c = in.nextLong();
        int[] from = new int[m], to = new int[m], people = new int[m];
        for (int i = 0; i < m; i++) {
            from[i] = in.nextInt();
            to[i] = in.nextInt();
            people[i] = in.nextInt();
        }
        System.out.println(bookingToCancel(n, c, from, to, people));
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
