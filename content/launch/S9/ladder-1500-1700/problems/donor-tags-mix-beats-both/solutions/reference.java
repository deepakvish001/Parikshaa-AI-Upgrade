import java.io.*;
import java.util.*;

public class Main {
    // Return the number of pairs whose XOR is larger than both tags.
    static long countPairs(int n, int[] a) {
        long[] top = new long[32];
        for (int x : a) top[32 - Integer.numberOfLeadingZeros(x)]++;
        long total = 0;
        for (int x : a) {
            int len = 32 - Integer.numberOfLeadingZeros(x);
            for (int l = 1; l < len; l++)
                if (((x >> (l - 1)) & 1) == 0) total += top[l];  // viz: add
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(countPairs(n, a));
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
