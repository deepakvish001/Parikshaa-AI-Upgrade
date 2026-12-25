import java.io.*;
import java.util.*;

public class Main {
    // colour[i] is the colour of bulb i, for i = 1..n. Return the fewest presses.
    static long minPresses(int n, int c, int[] colour) {
        long[] added = new long[n + 1];
        long total = 0;
        for (int i = 1; i <= n; i++) {
            long need = (c - (colour[i] + added[i]) % c) % c;  // viz: press
            total += need;
            if (need != 0) {
                for (int j = i + i; j <= n; j += i) added[j] += need;
            }
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int c = in.nextInt();
        int[] colour = new int[n + 1];
        for (int i = 1; i <= n; i++) colour[i] = in.nextInt();
        System.out.println(minPresses(n, c, colour));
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
