import java.io.*;
import java.util.*;

public class Main {
    static long fewestServings(int n, long[] rotis) {
        long s = 0, least = 0, total = 0, oddPairs = 0;
        for (int i = 1; i < n; i++) {
            s = rotis[i - 1] - s;  // viz: pair
            total += s;
            if (i % 2 == 1) {
                oddPairs++;
                least = Math.max(least, s);
            } else if (s > 0) {
                return -1;
            }
        }
        long last = rotis[n - 1] - s;
        long top = 0;
        for (long x : rotis) top = Math.max(top, x);
        long level;
        if (n % 2 == 0) {
            if (last != 0) return -1;
            level = Math.max(least, top);
        } else {
            level = last;
            if (level < least || level < top) return -1;
        }
        return oddPairs * level - total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] rotis = new long[n];
        for (int i = 0; i < n; i++) rotis[i] = in.nextLong();
        System.out.println(fewestServings(n, rotis));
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
