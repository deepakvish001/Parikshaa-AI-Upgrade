import java.io.*;
import java.util.*;

public class Main {
    // Return the number of winning first moves.
    static int countWinningTakes(long[] a) {
        long[] numbers = new long[a.length];
        long total = 0;
        for (int i = 0; i < a.length; i++) {
            long y = a[i] + 1;
            while (y % 2 == 0) y /= 2;
            numbers[i] = (y - 1) / 2;
            total ^= numbers[i];  // viz: xor
        }
        if (total == 0) return 0;
        int result = 0;
        for (int i = 0; i < a.length; i++)
            if (2 * (numbers[i] ^ total) + 1 <= a[i]) result++;  // viz: test
        return result;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        System.out.println(countWinningTakes(a));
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
