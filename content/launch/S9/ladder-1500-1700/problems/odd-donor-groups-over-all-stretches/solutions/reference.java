import java.io.*;
import java.util.*;

public class Main {
    static long totalOdd(int n, int[] g) {
        int size = 0;
        for (int x : g) size = Math.max(size, x + 1);
        int[] last = new int[size], isOdd = new int[size];
        long[] odd = new long[size];
        for (int i = 1; i <= n; i++) {
            int x = g[i - 1];
            if (isOdd[x] == 1) odd[x] += i - last[x];
            isOdd[x] ^= 1;
            last[x] = i;  // viz: card
        }
        long total = 0;
        for (int x = 1; x < size; x++) {
            if (isOdd[x] == 1) odd[x] += n + 1 - last[x];
            total += odd[x] * (n + 1 - odd[x]);
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] g = new int[n];
        for (int i = 0; i < n; i++) g[i] = in.nextInt();
        System.out.println(totalOdd(n, g));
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
