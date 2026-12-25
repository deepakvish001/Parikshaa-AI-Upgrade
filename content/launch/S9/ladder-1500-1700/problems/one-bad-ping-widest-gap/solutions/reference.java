import java.io.*;
import java.util.*;

public class Main {
    static int common(int a, int b) {
        while (b != 0) {
            int r = a % b;
            a = b;
            b = r;
        }
        return a;
    }

    static int widestGap(int n, int[] t) {
        int[] diff = new int[n], after = new int[n + 1];
        for (int i = 0; i < n; i++) diff[i] = Math.abs(t[i] - t[0]);
        for (int i = n - 1; i > 0; i--) after[i] = common(after[i + 1], diff[i]);
        int first = 0;
        for (int i = 2; i < n; i++) first = common(first, Math.abs(t[i] - t[1]));
        if (first == 0) return 0;
        int best = first, before = 0;
        for (int i = 1; i < n; i++) {
            int g = common(before, after[i + 1]);  // viz: skip
            if (g == 0) return 0;
            best = Math.max(best, g);
            before = common(before, diff[i]);
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] t = new int[n];
        for (int i = 0; i < n; i++) t[i] = in.nextInt();
        System.out.println(widestGap(n, t));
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
