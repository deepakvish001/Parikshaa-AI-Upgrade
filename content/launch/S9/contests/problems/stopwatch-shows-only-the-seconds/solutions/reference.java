import java.io.*;
import java.util.*;

public class Main {
    static long totalTime(int n, int m, int[] shown) {
        long total = 0;
        int before = 0;
        for (int now : shown) {
            int lap = m + ((now - before - m) % 60 + 60) % 60;  // viz: lap
            total += lap;
            before = now;
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        int[] shown = new int[n];
        for (int i = 0; i < n; i++) shown[i] = in.nextInt();
        System.out.println(totalTime(n, m, shown));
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
