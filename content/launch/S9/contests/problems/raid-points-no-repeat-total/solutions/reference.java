import java.io.*;
import java.util.*;

public class Main {
    // Return n targets, or an empty array when there is no sheet.
    static long[] buildSheet(int n, long k, long s) {
        if (k == 1) return n == 1 && s == 1 ? new long[] {1} : new long[0];
        long low = n + n / 2, total = n * (k + 1);
        if (s < low || s > total - low) return new long[0];
        boolean mirrored = 2 * s > total;
        if (mirrored) s = total - s;
        long[] sheet = new long[n];
        for (int i = 0; i < n; i++) sheet[i] = 1 + i % 2;
        long extra = s - low;
        for (int start = 1; start >= 0; start--)
            for (int i = start; i < n; i += 2) {
                long add = Math.min(extra, k - 2);
                sheet[i] += add;  // viz: raise
                extra -= add;
            }
        if (mirrored)
            for (int i = 0; i < n; i++) sheet[i] = k + 1 - sheet[i];
        return sheet;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long k = in.nextLong(), s = in.nextLong();
        long[] sheet = buildSheet(n, k, s);
        StringBuilder out = new StringBuilder();
        if (sheet.length == 0) out.append(-1);
        for (int i = 0; i < sheet.length; i++) out.append(i > 0 ? " " : "").append(sheet[i]);
        System.out.println(out);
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
